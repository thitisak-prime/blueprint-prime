# blueprint-prime

คลังปัญหาที่ลูกค้าเคยเจอ แยกตาม feature ของระบบ Prime พร้อมสาเหตุ วิธีแก้ และ wireframe หน้าจอที่เกิดปัญหา
คนและ AI ใช้ค้นก่อนแก้บั๊กใหม่ เพื่อไม่ต้องแก้เรื่องเดิมซ้ำ

> repo นี้ต้องเป็น **private** เพราะเกี่ยวกับระบบของลูกค้า

## โครงสร้าง

```
features/
  <feature>/                    เช่น packing, picking, goods-receive
    feature.md                  การ์ดฝั่งซ้าย: feature คืออะไร อยู่ใน repo ไหน
    problems/
      <ชื่อปัญหา>.md             การ์ดฝั่งขวา: อาการ · สาเหตุ · วิธีแก้ · วิธีป้องกัน
    wireframes/
      <หน้าจอ>.html             wireframe หน้าจอ (HTML) ใช้ kit กลาง
templates/                      แม่แบบสำหรับ copy ไปใช้
wireframes/kit.css              สไตล์กลางของ wireframe ทุกหน้า
scripts/build.mjs               รวมทุกไฟล์เป็นข้อมูลของหน้าแสดงผล
viewer/index.html               หน้าแสดงผล: feature ซ้าย ปัญหา + wireframe ขวา
```

## กติกา

- **ห้ามใส่ข้อมูลลูกค้าจริง:** ชื่อลูกค้า เลข order ชื่อคน เบอร์โทร ข้อมูลสินค้าจริง ให้ใช้คำกลางๆ เช่น "ลูกค้า A", "ORD-0001"
- 1 ไฟล์ = 1 ปัญหา ตั้งชื่อไฟล์เป็น kebab-case ภาษาอังกฤษ เช่น `cancel-packing-outbound-mismatch.md`
- เขียนให้คนไม่เขียนโค้ดอ่านเข้าใจ: อาการคือสิ่งที่ผู้ใช้เห็น สาเหตุอธิบายเป็นภาษาคน
- ชื่อไฟล์โค้ดที่เกี่ยว ใส่ path ใน repo นั้นๆ ไม่ใส่ path ของเครื่องตัวเอง
- เพิ่มหรือแก้ผ่าน Pull Request ให้มีคนรีวิวก่อน merge

## เพิ่มปัญหาใหม่

1. ถ้ายังไม่มีโฟลเดอร์ feature: copy `templates/feature.md` ไปเป็น `features/<feature>/feature.md`
2. copy `templates/problem.md` ไปไว้ที่ `features/<feature>/problems/<ชื่อปัญหา>.md` แล้วกรอก
3. ถ้ามีหน้าจอเกี่ยวข้อง: copy `templates/wireframe.html` ไปไว้ที่ `features/<feature>/wireframes/` แล้วใส่ชื่อไฟล์ใน `wireframe:` ของปัญหา
4. รัน `node scripts/build.mjs` แล้วเปิด `viewer/index.html` ดูผล
5. commit แล้วเปิด Pull Request

ถ้าติดตั้ง plugin `prime` ไว้ สั่ง AI ให้สร้างไฟล์ปัญหาจากบั๊กที่เพิ่งแก้ได้ (สกิลกำลังจะเพิ่ม)

## หน้าแสดงผล

```
node scripts/build.mjs
```
จากนั้นเปิด `viewer/index.html` ในเบราว์เซอร์ได้เลย ไม่ต้องรัน server
สคริปต์ไม่ต้องติดตั้ง package เพิ่ม ใช้ Node.js 18 ขึ้นไป

## ค่าที่ใช้ใน problem.md

| field | ค่า |
|---|---|
| `side` | `fe` หน้าบ้าน · `be` หลังบ้าน · `x` ข้ามฝั่ง |
| `status` | `open` เปิดอยู่ · `wip` กำลังแก้ · `done` แก้แล้ว |
| `repos` | repo ที่เกี่ยว เช่น `[prime-wms-web, prime-wms-packing-core]` |
| `files` | ไฟล์โค้ดที่เกี่ยว path ใน repo |
| `wireframe` | ชื่อไฟล์ใน `wireframes/` ของ feature นั้น (ไม่มีก็เว้นว่าง) |
| `date` | วันที่พบปัญหา `YYYY-MM-DD` |

## Deploy (Vercel)
1. Vercel → Add New Project → เลือก repo `blueprint-prime` (Framework Preset: Other)
2. ไม่ต้องตั้งค่าเพิ่ม `vercel.json` กำหนดให้แล้ว: รัน `node scripts/build.mjs --dist` แล้วเผยแพร่โฟลเดอร์ `dist/`
3. push เข้า `main` เมื่อไหร่ Vercel สร้างหน้าใหม่ให้เอง

## เพิ่มหรือแก้เรื่อง
- ใน Claude Code ที่ติดตั้งปลั๊กอิน prime: `/prime:case <เล่าปัญหา>` หรือ `/prime:case <ลิงก์หน้าเรื่อง> <สิ่งที่จะแก้>` AI เขียนไฟล์ตามแม่แบบ ให้ดูร่าง แล้วส่งขึ้น GitHub ให้เอง ใส่ `pr` ถ้าอยากให้คนตรวจก่อน
- แก้เล็กน้อย: กด "แก้ไขเรื่องนี้" ในหน้าเรื่อง แล้ว Commit บน GitHub ได้เลย
