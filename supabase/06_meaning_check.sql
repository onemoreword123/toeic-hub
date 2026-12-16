-- 06. Kiểm tra nghĩa tiếng Việt của từ vựng (tự kiểm tra, không tính điểm homework)
-- exercise_keys.match = 'meaning' → so khớp mềm: chấp nhận nhiều nghĩa, cho phép viết thêm chữ
-- (vd "sự giảm giá" chứa "giảm giá"), nhiều nghĩa cách nhau bằng dấu phẩy, gõ không dấu cũng được.

alter table public.exercise_keys add column if not exists match text not null default 'exact';

-- chuẩn hoá tiếng Việt: chữ thường, Unicode NFC, bỏ dấu câu
create or replace function public.vn_norm(t text)
returns text language sql immutable as $$
  select trim(regexp_replace(regexp_replace(
    lower(normalize(coalesce(t, ''), NFC)),
    '[.,;:!?()"“”''‘’/\\_–—-]+', ' ', 'g'), '\s+', ' ', 'g'))
$$;

-- bỏ dấu tiếng Việt (dùng khi học sinh gõ không dấu)
create or replace function public.vn_plain(t text)
returns text language sql immutable as $$
  select translate(t,
    'àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ',
    'aaaaaaaaaaaaaaaaaeeeeeeeeeeeiiiiiooooooooooooooooouuuuuuuuuuuyyyyyd')
$$;

-- thống nhất cách bỏ dấu kiểu cũ/mới: hoà = hòa, khoá = khóa, thuỷ = thủy
create or replace function public.vn_tone(t text)
returns text language sql immutable as $$
  select regexp_replace(regexp_replace(regexp_replace(regexp_replace(regexp_replace(
         regexp_replace(regexp_replace(regexp_replace(regexp_replace(regexp_replace(
         regexp_replace(regexp_replace(regexp_replace(regexp_replace(regexp_replace(t,
    'oà', 'òa', 'g'), 'oá', 'óa', 'g'), 'oả', 'ỏa', 'g'), 'oã', 'õa', 'g'), 'oạ', 'ọa', 'g'),
    'oè', 'òe', 'g'), 'oé', 'óe', 'g'), 'oẻ', 'ỏe', 'g'), 'oẽ', 'õe', 'g'), 'oẹ', 'ọe', 'g'),
    'uỳ', 'ùy', 'g'), 'uý', 'úy', 'g'), 'uỷ', 'ủy', 'g'), 'uỹ', 'ũy', 'g'), 'uỵ', 'ụy', 'g')
$$;

create or replace function public.meaning_ok(acc text[], given text)
returns boolean language plpgsql immutable as $$
declare part text; p text; a text; an text; plain_given boolean;
begin
  for part in select regexp_split_to_table(coalesce(given, ''), '[,;/\n]|\s+hoặc\s+|\s+or\s+') loop
    p := public.vn_tone(public.vn_norm(part));
    continue when p = '';
    plain_given := p = public.vn_plain(p);
    foreach a in array acc loop
      an := public.vn_tone(public.vn_norm(a));
      continue when an = '';
      if (' ' || p || ' ') like ('% ' || an || ' %') then return true; end if;
      if plain_given and (' ' || p || ' ') like ('% ' || public.vn_plain(an) || ' %') then return true; end if;
    end loop;
  end loop;
  return false;
end;
$$;
