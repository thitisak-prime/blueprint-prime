// สร้างโดย scripts/build.mjs ห้ามแก้ไฟล์นี้เอง
window.BLUEPRINT = {
  "builtAt": "2026-12-08T06:33:19.956Z",
  "features": [
    {
      "id": "packing",
      "name": "Packing",
      "module": "Outbound",
      "repos": [
        "prime-wms-web",
        "prime-wms-packing-core"
      ],
      "order": 10,
      "desc": "สแกนแพ็กสินค้าลงกล่อง ปิดกล่อง และยืนยันการแพ็กก่อนส่ง",
      "problems": [
        {
          "id": "example-cancel-packing-outbound-mismatch",
          "title": "(ตัวอย่าง) ยกเลิก packing แล้วสถานะฝั่ง outbound ไม่ตรงกัน",
          "side": "be",
          "status": "done",
          "repos": [
            "prime-wms-packing-core"
          ],
          "files": [
            "internal/services/packing-service/cancel-packing.go"
          ],
          "date": "2026-12-08",
          "wireframe": "../features/packing/wireframes/packing-list.html",
          "sections": {
            "อาการ": "กดยกเลิก packing แล้วระบบแจ้ง error แต่หน้า outbound ขึ้นว่ายกเลิกไปแล้ว ข้อมูลสองระบบไม่ตรงกัน",
            "สาเหตุ": "ระบบแจ้ง outbound ก่อนบันทึกของตัวเอง พอบันทึก packing ไม่สำเร็จ ขั้นแรกที่ทำไปแล้วจึงย้อนกลับไม่ได้",
            "วิธีแก้": "บันทึก packing ให้สำเร็จก่อน แล้วค่อยแจ้ง outbound",
            "วิธีป้องกัน": "งานที่ต้องเรียกหลายระบบ ให้บันทึกของตัวเองก่อนเสมอ และเพิ่ม test กรณีบันทึกไม่สำเร็จ"
          },
          "path": "features/packing/problems/example-cancel-packing-outbound-mismatch.md"
        }
      ]
    }
  ]
};
