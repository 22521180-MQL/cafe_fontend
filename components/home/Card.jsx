import React from "react";
import { Link } from 'react-router-dom'

export default function Card() {
  return (
    <section className="py-10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="border rounded-lg p-6 text-center shadow-sm">
              <div className="text-3xl mb-3">☕</div>
              <h3 className="font-semibold">Menu Đa Dạng</h3>
              <p className="text-sm text-slate-600 mt-2">Thức uống & đồ ăn phong phú</p>
            </div>

            <div className="border rounded-lg p-6 text-center shadow-sm">
              <div className="text-3xl mb-3">🚚</div>
              <h3 className="font-semibold">Giao Hàng Nhanh</h3>
              <p className="text-sm text-slate-600 mt-2">Đơn đến tay bạn nhanh chóng</p>
            </div>

            <div className="border rounded-lg p-6 text-center shadow-sm">
              <div className="text-3xl mb-3">⭐</div>
              <h3 className="font-semibold">Chất Lượng 5 Sao</h3>
              <p className="text-sm text-slate-600 mt-2">Nguyên liệu tươi, phục vụ tận tâm</p>
            </div>
          </div>
        </div>
      </section>
  );
} 