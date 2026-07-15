import type { PhonicsWord, WordFamily } from "@/types/phonics";

const word = (
  beginning: string,
  family: string,
  emoji: string,
  thaiMeaning: string,
): PhonicsWord => ({
  word: `${beginning}${family}`,
  beginning,
  family,
  emoji,
  thaiMeaning,
});

export const wordFamilies: WordFamily[] = [
  {
    id: "at",
    label: "-at",
    words: [
      word("b", "at", "🦇", "ค้างคาว"),
      word("c", "at", "🐱", "แมว"),
      word("f", "at", "🐻", "อ้วน"),
      word("h", "at", "🎩", "หมวก"),
      word("m", "at", "🟫", "เสื่อ"),
      word("p", "at", "🤚", "ตบเบา ๆ"),
      word("r", "at", "🐀", "หนู"),
      word("s", "at", "🪑", "นั่ง"),
    ],
  },
  {
    id: "an",
    label: "-an",
    words: [
      word("b", "an", "🚫", "ห้าม"),
      word("c", "an", "🥫", "กระป๋อง"),
      word("f", "an", "🪭", "พัด"),
      word("m", "an", "👨", "ผู้ชาย"),
      word("p", "an", "🍳", "กระทะ"),
      word("r", "an", "🏃", "วิ่งแล้ว"),
      word("t", "an", "☀️", "ผิวสีแทน"),
      word("v", "an", "🚐", "รถตู้"),
    ],
  },
  {
    id: "and",
    label: "-and",
    words: [
      word("b", "and", "🎺", "วงดนตรี"),
      word("h", "and", "✋", "มือ"),
      word("l", "and", "🏞️", "แผ่นดิน"),
      word("s", "and", "🏖️", "ทราย"),
      word("w", "and", "🪄", "ไม้กายสิทธิ์"),
    ],
  },
  {
    id: "ap",
    label: "-ap",
    words: [
      word("c", "ap", "🧢", "หมวกแก๊ป"),
      word("g", "ap", "↔️", "ช่องว่าง"),
      word("l", "ap", "🧒", "ตัก"),
      word("m", "ap", "🗺️", "แผนที่"),
      word("n", "ap", "😴", "งีบหลับ"),
      word("t", "ap", "🚰", "ก๊อกน้ำ"),
    ],
  },
  {
    id: "ad",
    label: "-ad",
    words: [
      word("b", "ad", "👎", "ไม่ดี"),
      word("d", "ad", "👨‍👧", "พ่อ"),
      word("h", "ad", "🕰️", "มีแล้ว"),
      word("m", "ad", "😠", "โกรธ"),
      word("s", "ad", "😢", "เศร้า"),
    ],
  },
  {
    id: "am",
    label: "-am",
    words: [
      word("d", "am", "🏞️", "เขื่อน"),
      word("h", "am", "🍖", "แฮม"),
      word("j", "am", "🍓", "แยม"),
      word("r", "am", "🐏", "แกะตัวผู้"),
      word("y", "am", "🍠", "มันเทศ"),
    ],
  },
  {
    id: "in",
    label: "-in",
    words: [
      word("b", "in", "🗑️", "ถัง"),
      word("f", "in", "🐟", "ครีบ"),
      word("p", "in", "📌", "หมุด"),
      word("t", "in", "🥫", "ดีบุก"),
      word("w", "in", "🏆", "ชนะ"),
    ],
  },
  {
    id: "ind",
    label: "-ind",
    words: [
      word("b", "ind", "🪢", "ผูก"),
      word("f", "ind", "🔎", "ค้นหา"),
      word("k", "ind", "💛", "ใจดี"),
      word("m", "ind", "🧠", "จิตใจ"),
      word("w", "ind", "💨", "ลม"),
    ],
  },
  {
    id: "it",
    label: "-it",
    words: [
      word("b", "it", "🍪", "กัดแล้ว"),
      word("f", "it", "💪", "พอดี"),
      word("h", "it", "🥁", "ตี"),
      word("k", "it", "🧰", "ชุดอุปกรณ์"),
      word("l", "it", "💡", "จุดไฟแล้ว"),
      word("p", "it", "🕳️", "หลุม"),
      word("s", "it", "🪑", "นั่ง"),
    ],
  },
  {
    id: "ip",
    label: "-ip",
    words: [
      word("d", "ip", "🥣", "จุ่ม"),
      word("h", "ip", "🕺", "สะโพก"),
      word("l", "ip", "👄", "ริมฝีปาก"),
      word("r", "ip", "📄", "ฉีก"),
      word("s", "ip", "🥤", "จิบ"),
      word("t", "ip", "🔺", "ปลาย"),
    ],
  },
  {
    id: "ig",
    label: "-ig",
    words: [
      word("b", "ig", "🐘", "ใหญ่"),
      word("d", "ig", "⛏️", "ขุด"),
      word("f", "ig", "🟣", "มะเดื่อ"),
      word("p", "ig", "🐷", "หมู"),
      word("r", "ig", "⛵", "แท่นขึงใบเรือ"),
      word("w", "ig", "👩‍🦰", "วิกผม"),
    ],
  },
  {
    id: "op",
    label: "-op",
    words: [
      word("c", "op", "👮", "ตำรวจ"),
      word("h", "op", "🐰", "กระโดด"),
      word("m", "op", "🧹", "ไม้ถูพื้น"),
      word("p", "op", "🎈", "เสียงป๊อบ"),
      word("t", "op", "🔝", "ด้านบน"),
    ],
  },
  {
    id: "ot",
    label: "-ot",
    words: [
      word("c", "ot", "🛏️", "เตียงเล็ก"),
      word("d", "ot", "🔴", "จุด"),
      word("h", "ot", "🔥", "ร้อน"),
      word("l", "ot", "🔢", "จำนวนมาก"),
      word("p", "ot", "🍲", "หม้อ"),
      word("r", "ot", "🍎", "เน่า"),
    ],
  },
  {
    id: "og",
    label: "-og",
    words: [
      word("d", "og", "🐶", "สุนัข"),
      word("f", "og", "🌫️", "หมอก"),
      word("h", "og", "🐗", "หมูป่า"),
      word("j", "og", "🏃‍♀️", "วิ่งเหยาะ ๆ"),
      word("l", "og", "🪵", "ท่อนไม้"),
    ],
  },
  {
    id: "un",
    label: "-un",
    words: [
      word("b", "un", "🍞", "ขนมปังก้อน"),
      word("f", "un", "🎉", "สนุก"),
      word("n", "un", "👩‍🦳", "แม่ชี"),
      word("r", "un", "🏃", "วิ่ง"),
      word("s", "un", "☀️", "ดวงอาทิตย์"),
    ],
  },
  {
    id: "ug",
    label: "-ug",
    words: [
      word("b", "ug", "🐞", "แมลง"),
      word("d", "ug", "⛏️", "ขุดแล้ว"),
      word("h", "ug", "🤗", "กอด"),
      word("j", "ug", "🏺", "เหยือก"),
      word("m", "ug", "☕", "แก้วมัค"),
      word("r", "ug", "🧶", "พรม"),
    ],
  },
  {
    id: "up",
    label: "-up",
    words: [
      word("c", "up", "🥤", "ถ้วย"),
      word("p", "up", "🐶", "ลูกสุนัข"),
      word("s", "up", "🥣", "จิบกิน"),
      word("y", "up", "👍", "ใช่"),
    ],
  },
  {
    id: "en",
    label: "-en",
    words: [
      word("d", "en", "🦊", "โพรงสัตว์"),
      word("h", "en", "🐔", "แม่ไก่"),
      word("m", "en", "👨‍👨‍👦", "ผู้ชายหลายคน"),
      word("p", "en", "🖊️", "ปากกา"),
      word("t", "en", "🔟", "สิบ"),
    ],
  },
  {
    id: "et",
    label: "-et",
    words: [
      word("b", "et", "🎲", "เดิมพัน"),
      word("g", "et", "🙌", "ได้รับ"),
      word("j", "et", "✈️", "เครื่องบินเจ็ต"),
      word("n", "et", "🥅", "ตาข่าย"),
      word("p", "et", "🐕", "สัตว์เลี้ยง"),
      word("s", "et", "🧩", "ชุด"),
      word("w", "et", "💧", "เปียก"),
    ],
  },
];

export const allWords = wordFamilies.flatMap((family) => family.words);

export const findWord = (value: string) =>
  allWords.find((item) => item.word === value);
