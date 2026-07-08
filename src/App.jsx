import { useState } from 'react'

function App() {
  return (
    <div style={{ 
      display: 'flex', 
      height: '100vh', 
      width: '100vw',
      fontFamily: '"Segoe UI", Roboto, Helvetica, Arial, sans-serif', 
      margin: 0, 
      padding: 0,
      boxSizing: 'border-box',
      backgroundColor: '#ffffff', // 🌟 CẬP NHẬT: Đổi nền tổng thể đằng sau thành màu trắng tinh
      position: 'fixed',
      top: 0,
      left: 0
    }}>
      
      {/* 1. THANH SIDEBAR BÊN TRÁI - Giữ nguyên màu cam đào sữa dễ thương để làm điểm nhấn */}
      <div style={{ 
        width: '260px', 
        backgroundColor: '#fff3e3', 
        padding: '25px 20px', 
        borderRight: '2px dashed #fed7aa', 
        display: 'flex',
        flexDirection: 'column',
        gap: '20px',
        height: '100%',
        boxSizing: 'border-box'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{ fontSize: '24px' }}>🌈</span>
          <h3 style={{ margin: 0, color: '#c2410c', fontSize: '20px', fontWeight: '700' }}>Susu Notebook</h3>
        </div>

        <button style={{ 
          width: '100%', 
          padding: '12px', 
          backgroundColor: '#ffedd5', 
          color: '#ea580c',
          border: 'none', 
          borderRadius: '12px', 
          fontWeight: 'bold',
          fontSize: '14px',
          cursor: 'pointer', 
          boxShadow: '0 2px 4px rgba(234, 88, 12, 0.05)'
        }}>
          ✨ Thêm thư mục mới
        </button>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div style={{ 
            padding: '10px 12px', 
            borderRadius: '10px', 
            backgroundColor: '#fffdfa', 
            cursor: 'pointer', 
            fontWeight: '600',
            color: '#431407',
            boxShadow: '0 2px 5px rgba(0,0,0,0.01)'
          }}>
            📂 Lập trình
          </div>
          
          <div style={{ 
            padding: '8px 12px 8px 30px', 
            borderRadius: '10px', 
            cursor: 'pointer', 
            color: '#9a3412',
            fontSize: '14px',
            backgroundColor: 'rgba(254, 215, 170, 0.4)'
          }}>
            🌱 Backend Node.js
          </div>

          <div style={{ 
            padding: '10px 12px', 
            borderRadius: '10px', 
            cursor: 'pointer', 
            fontWeight: '600',
            color: '#431407'
          }}>
            🧸 Đời sống & Chill
          </div>
        </div>
      </div>

      {/* 2. VÙNG NỘI DUNG BÊN PHẢI - Đã làm trắng đồng bộ đằng sau */}
      <div style={{ 
        flex: 1, 
        padding: '40px', 
        backgroundColor: '#ffffff', // 🌟 CẬP NHẬT: Đổi nền vùng làm việc thành màu trắng tinh
        overflowY: 'auto',
        height: '100%',
        boxSizing: 'border-box'
      }}>
        
        <div style={{ margin: '0 0 30px 0' }}>
          <h2 style={{ margin: '0 0 8px 0', color: '#1c1917', fontSize: '26px' }}>📝 Góc Sáng Tạo</h2>
          <p style={{ color: '#78716c', margin: 0, fontSize: '15px' }}>Đang xem thư mục: <span style={{ backgroundColor: '#fef3c7', padding: '3px 8px', borderRadius: '6px', color: '#d97706', fontWeight: '600' }}>🌱 Backend Node.js</span></p>
        </div>
        
        {/* Khu vực tạo ghi chú */}
        <div style={{ 
          backgroundColor: '#ffffff', 
          border: '1px solid #f1f0ec', 
          padding: '30px', 
          borderRadius: '20px', 
          maxWidth: '700px',
          margin: '0 auto',
          boxShadow: '0 10px 30px -5px rgba(67, 20, 7, 0.04)' // Giữ bóng đổ mờ nhẹ để cái hộp vẫn nổi bật trên nền trắng
        }}>
          <h3 style={{ margin: '0 0 20px 0', color: '#44403c', fontSize: '18px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span>✏️</span> Viết ghi chú mới
          </h3>
          
          {/* Ô nhập tiêu đề */}
          <input 
            type="text" 
            placeholder="Đặt tiêu đề thật kêu nào..." 
            style={{ 
              width: '100%', 
              padding: '14px', 
              marginBottom: '10px', 
              borderRadius: '12px', 
              border: '1px solid #e7e5e4', 
              backgroundColor: '#fafaf9',
              fontSize: '15px',
              outline: 'none',
              boxSizing: 'border-box'
            }}
          />

          {/* Thanh công cụ (Toolbar) */}
          <div style={{ 
            display: 'flex', 
            gap: '6px', 
            padding: '8px 12px', 
            backgroundColor: '#f5f5f4', 
            borderRadius: '10px', 
            marginBottom: '10px', 
            alignItems: 'center',
            flexWrap: 'wrap'
          }}>
            <button title="In đậm" style={{ border: 'none', backgroundColor: 'transparent', padding: '6px 10px', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold', color: '#44403c', fontSize: '14px' }}>B</button>
            <button title="In nghiêng" style={{ border: 'none', backgroundColor: 'transparent', padding: '6px 10px', borderRadius: '6px', cursor: 'pointer', fontStyle: 'italic', color: '#44403c', fontSize: '14px' }}>I</button>
            <button title="Gạch chân" style={{ border: 'none', backgroundColor: 'transparent', padding: '6px 10px', borderRadius: '6px', cursor: 'pointer', textDecoration: 'underline', color: '#44403c', fontSize: '14px' }}>U</button>
            
            <div style={{ width: '1px', height: '18px', backgroundColor: '#e7e5e4', margin: '0 4px' }}></div>
            
            <button title="Căn lề trái" style={{ border: 'none', backgroundColor: 'transparent', padding: '6px 10px', borderRadius: '6px', cursor: 'pointer', color: '#44403c', fontSize: '13px' }}>⬅️ Trái</button>
            <button title="Căn giữa" style={{ border: 'none', backgroundColor: 'transparent', padding: '6px 10px', borderRadius: '6px', cursor: 'pointer', color: '#44403c', fontSize: '13px' }}>🔲 Giữa</button>
            <button title="Căn lề phải" style={{ border: 'none', backgroundColor: 'transparent', padding: '6px 10px', borderRadius: '6px', cursor: 'pointer', color: '#44403c', fontSize: '13px' }}>➡️ Phải</button>

            <div style={{ width: '1px', height: '18px', backgroundColor: '#e7e5e4', margin: '0 4px' }}></div>

            <button title="Thêm danh sách tích chọn" style={{ 
              border: 'none', 
              backgroundColor: '#fef3c7', 
              color: '#d97706',
              padding: '6px 12px', 
              borderRadius: '8px', 
              cursor: 'pointer', 
              fontWeight: '600',
              fontSize: '13px',
              display: 'flex',
              alignItems: 'center',
              gap: '4px'
            }}>
              ☑️ Việc cần làm
            </button>

            <button title="Chèn hình ảnh" style={{ border: 'none', backgroundColor: 'transparent', padding: '6px 10px', borderRadius: '6px', cursor: 'pointer', fontSize: '14px' }}>📷 Ảnh</button>
            <button title="Chèn liên kết" style={{ border: 'none', backgroundColor: 'transparent', padding: '6px 10px', borderRadius: '6px', cursor: 'pointer', fontSize: '14px' }}>🔗 Link</button>
          </div>
          
          {/* Ô nhập nội dung */}
          <textarea 
            placeholder="Hôm nay bạn học được điều gì mới? Ghi lại ở đây nhé..." 
            rows="6"
            style={{ 
              width: '100%', 
              padding: '14px', 
              borderRadius: '12px', 
              border: '1px solid #e7e5e4', 
              backgroundColor: '#fafaf9',
              fontSize: '15px',
              outline: 'none',
              resize: 'vertical',
              fontFamily: 'inherit',
              boxSizing: 'border-box'
            }}
          />
          
          {/* Nút lưu */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '15px' }}>
            <button style={{ 
              padding: '12px 28px', 
              backgroundColor: '#3b82f6', 
              color: 'white', 
              border: 'none', 
              borderRadius: '12px', 
              fontWeight: '600',
              fontSize: '15px',
              cursor: 'pointer', 
              boxShadow: '0 4px 6px -1px rgba(59, 130, 246, 0.2)'
            }}>
              ✨ Lưu Lại Ngay
            </button>
          </div>
        </div>

      </div>

    </div>
  )
}

export default App