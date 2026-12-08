---
title: (ตัวอย่าง) ยกเลิก packing แล้วสถานะฝั่ง outbound ไม่ตรงกัน
side: be
status: done
repos: [prime-wms-packing-core]
files: [internal/services/packing-service/cancel-packing.go]
wireframe: packing-list.html
date: 2026-12-08
---
## อาการ
กดยกเลิก packing แล้วระบบแจ้ง error แต่หน้า outbound ขึ้นว่ายกเลิกไปแล้ว ข้อมูลสองระบบไม่ตรงกัน

## สาเหตุ
ระบบแจ้ง outbound ก่อนบันทึกของตัวเอง พอบันทึก packing ไม่สำเร็จ ขั้นแรกที่ทำไปแล้วจึงย้อนกลับไม่ได้

## วิธีแก้
บันทึก packing ให้สำเร็จก่อน แล้วค่อยแจ้ง outbound

## วิธีป้องกัน
งานที่ต้องเรียกหลายระบบ ให้บันทึกของตัวเองก่อนเสมอ และเพิ่ม test กรณีบันทึกไม่สำเร็จ

> ไฟล์นี้เป็นตัวอย่างรูปแบบ ลบทิ้งได้เมื่อมีเคสจริง
