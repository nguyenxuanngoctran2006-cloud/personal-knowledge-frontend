import { useState, useEffect } from 'react'
import axios from 'axios'

function App() {
  const [folders, setFolders] = useState([])
  const [notes, setNotes] = useState([])     
  const [selectedFolderId, setSelectedFolderId] = useState(null) 
  const [title, setTitle] = useState('')     
  const [content, setContent] = useState('') 

  useEffect(() => {
    fetchFolders()
    fetchNotes() 
  }, [])

  // Lấy danh sách thư mục từ Backend
  const fetchFolders = async () => {
    try {
      const response = await axios.get('http://localhost:3000/api/folders')
      setFolders(response.data)
    } catch (error) {
      console.error("❌ Lỗi lấy danh sách thư mục:", error)
    }
  }

  // Lấy danh sách tất cả ghi chú từ Backend
  const fetchNotes = async () => {
    try {
      const response = await axios.get('http://localhost:3000/api/notes')
      setNotes(response.data) 
    } catch (error) {
      console.error("❌ Lỗi lấy danh sách ghi chú:", error)
    }
  }

  // Hàm thêm thư mục mới
  const handleAddFolder = async () => {
    const folderName = prompt("Nhập tên thư mục mới siêu cấp đáng yêu nào:")
    if (!folderName) return

    try {
      await axios.post('http://localhost:3000/api/folders', { name: folderName })
      alert("✨ Tạo thư mục thành công rồi nè!")
      fetchFolders()
    } catch (error) {
      alert("❌ Tạo thất bại rồi!")
    }
  }

  // Hàm lưu ghi chú mới (Đã sửa lỗi ID 0 hoặc ID không hợp lệ)
  const handleSaveNote = async () => {
    if (!selectedFolderId) {
      alert("🧸 Bạn ơi, hãy bấm click chọn một thư mục cụ thể bên thanh Sidebar trái trước nhé!")
      return
    }
    if (!title.trim()) {
      alert("🧸 Nhập tiêu đề cho ghi chú đã nhé!")
      return
    }

    const cleanFolderId = Number(selectedFolderId)
    if (!cleanFolderId || cleanFolderId <= 0) {
      alert("❌ ID thư mục không hợp lệ! Hãy thử click lại vào tên thư mục bên thanh Sidebar nha!")
      return
    }

    try {
      await axios.post('http://localhost:3000/api/notes', {
        title: title,
        content: content,
        folder_id: cleanFolderId 
      })
      
      alert("🎉 Đã lưu ghi chú vào thư mục thành công rồi nhé!")
      setTitle('')
      setContent('')
      fetchNotes() // Tải lại danh sách để hiển thị ngay lập tức
    } catch (error) {
      console.error("Lỗi lưu ghi chú cụ thể:", error)
      alert("❌ Lưu thất bại! Hãy kiểm tra lỗi chữ đỏ ở tab Console F12 nhé!")
    }
  }

  // Lọc ghi chú dựa theo ID thư mục đang chọn một cách chính xác
  const filteredNotes = notes.filter(note => Number(note.folder_id) === Number(selectedFolderId))

  // Tìm thông tin thư mục hiện tại đang chọn
  const currentFolder = folders.find(f => Number(f.id) === Number(selectedFolderId))

  return (
    <div style={{ 
      display: 'flex', height: '100vh', width: '100vw',
      fontFamily: '"Segoe UI", Roboto, Helvetica, Arial, sans-serif', 
      margin: 0, padding: 0, boxSizing: 'border-box',
      backgroundColor: '#ffffff', position: 'fixed', top: 0, left: 0
    }}>
      
      {/* 1. THANH SIDEBAR BÊN TRÁI */}
      <div style={{ 
        width: '280px', backgroundColor: '#fff3e3', padding: '25px 20px', 
        borderRight: '2px dashed #fed7aa', display: 'flex', flexDirection: 'column',
        gap: '20px', height: '100%', boxSizing: 'border-box'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{ fontSize: '24px' }}>🌈</span>
          <h3 style={{ margin: 0, color: '#c2410c', fontSize: '20px', fontWeight: '700' }}>Susu Notebook</h3>
        </div>

        <button onClick={handleAddFolder} style={{ 
          width: '100%', padding: '12px', backgroundColor: '#ffedd5', color: '#ea580c',
          border: 'none', borderRadius: '12px', fontWeight: 'bold', fontSize: '14px',
          cursor: 'pointer', boxShadow: '0 2px 4px rgba(234, 88, 12, 0.05)'
        }}>
          ✨ Thêm thư mục mới
        </button>
        
        {/* Danh sách thư mục load từ Database */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', overflowY: 'auto' }}>
          <p style={{ margin: '0 0 5px 0', fontSize: '12px', color: '#7c2d12', fontWeight: 'bold' }}>📁 THƯ MỤC CỦA BẠN:</p>
          {folders.length === 0 ? (
            <p style={{ color: '#9a3412', fontSize: '14px', textAlign: 'center' }}>Chưa có thư mục nào hết trơn 🧸</p>
          ) : (
            folders.map(folder => {
              const isSelected = Number(folder.id) === Number(selectedFolderId)
              return (
                <div 
                  key={folder.id} 
                  onClick={() => setSelectedFolderId(folder.id)} 
                  style={{ 
                    padding: '10px 12px', borderRadius: '10px', 
                    backgroundColor: isSelected ? '#ffedd5' : '#fffdfa', 
                    border: isSelected ? '1px solid #f97316' : '1px solid #f5f5f4',
                    cursor: 'pointer', 
                    fontWeight: isSelected ? '600' : '400',
                    color: isSelected ? '#ea580c' : '#431407', 
                    boxShadow: '0 2px 5px rgba(0,0,0,0.01)',
                    fontSize: '14px',
                    transition: 'all 0.2s ease'
                  }}
                >
                  📂 [{folder.id}] {folder.name}
                </div>
              )
            })
          )}
        </div>
      </div>

      {/* 2. VÙNG NỘI DUNG BÊN PHẢI */}
      <div style={{ flex: 1, padding: '40px', backgroundColor: '#ffffff', overflowY: 'auto', height: '100%', boxSizing: 'border-box' }}>
        
        {!selectedFolderId ? (
          /* TRƯỜNG HỢP Chưa chọn thư mục */
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '70%', color: '#78716c' }}>
            <span style={{ fontSize: '50px', marginBottom: '20px' }}>👈</span>
            <h3>Bạn ơi, hãy bấm chọn một thư mục bên thanh Sidebar trái để bắt đầu viết nhé!</h3>
          </div>
        ) : (
          /* TRƯỜNG HỢP Đã chọn thư mục */
          <div style={{ maxWidth: '700px', margin: '0 auto' }}>
            <div style={{ margin: '0 0 30px 0' }}>
              <h2 style={{ margin: '0 0 8px 0', color: '#1c1917', fontSize: '26px' }}>📝 Góc Sáng Tạo</h2>
              <p style={{ color: '#78716c', margin: 0, fontSize: '15px' }}>
                Đang xem thư mục: <span style={{ backgroundColor: '#fef3c7', padding: '3px 8px', borderRadius: '6px', color: '#d97706', fontWeight: '600' }}>📂 {currentFolder?.name} (ID: {selectedFolderId})</span>
              </p>
            </div>
            
            {/* Hộp viết ghi chú */}
            <div style={{ backgroundColor: '#ffffff', border: '1px solid #f1f0ec', padding: '30px', borderRadius: '20px', marginBottom: '40px', boxShadow: '0 10px 30px -5px rgba(67, 20, 7, 0.04)' }}>
              <h3 style={{ margin: '0 0 20px 0', color: '#44403c', fontSize: '18px' }}>
                ✏️ Viết ghi chú mới vào thư mục <span style={{ color: '#ea580c' }}>{currentFolder?.name}</span>
              </h3>
              
              <input 
                type="text" 
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Đặt tiêu đề thật kêu nào..." 
                style={{ width: '100%', padding: '14px', marginBottom: '10px', borderRadius: '12px', border: '1px solid #e7e5e4', backgroundColor: '#fafaf9', fontSize: '15px', outline: 'none', boxSizing: 'border-box' }} 
              />
              
              <textarea 
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Hôm nay bạn học được điều gì mới? Ghi lại ở đây nhé..." 
                rows="6" 
                style={{ width: '100%', padding: '14px', borderRadius: '12px', border: '1px solid #e7e5e4', backgroundColor: '#fafaf9', fontSize: '15px', outline: 'none', resize: 'vertical', fontFamily: 'inherit', boxSizing: 'border-box' }} 
              />
              
              <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '15px' }}>
                <button 
                  onClick={handleSaveNote}
                  style={{ padding: '12px 28px', backgroundColor: '#3b82f6', color: 'white', border: 'none', borderRadius: '12px', fontWeight: '600', fontSize: '15px', cursor: 'pointer', boxShadow: '0 4px 6px -1px rgba(59, 130, 246, 0.2)' }}
                >
                  ✨ Lưu Lại Ngay
                </button>
              </div>
            </div>

            {/* Danh sách ghi chú đã lọc */}
            <div>
              <h3 style={{ color: '#1c1917', borderBottom: '2px solid #f1f0ec', paddingBottom: '10px', marginBottom: '20px' }}>
                📚 Nhật Ký Ghi Chú - [{currentFolder?.name}] ({filteredNotes.length})
              </h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                {filteredNotes.length === 0 ? (
                  <p style={{ color: '#78716c', textAlign: 'center', fontStyle: 'italic', padding: '20px 0' }}>Thư mục này hiện tại chưa có ghi chú nào hết trơn 🧸 Hãy viết bài đầu tiên nha!</p>
                ) : (
                  filteredNotes.map(note => (
                    <div key={note.id} style={{ 
                      backgroundColor: '#fffdfa', border: '1px solid #f5f5f4', 
                      padding: '20px', borderRadius: '16px',
                      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.02)'
                    }}>
                      <h4 style={{ margin: '0 0 10px 0', color: '#431407', fontSize: '16px', fontWeight: '700' }}>
                        📌 {note.title} <span style={{ fontSize: '11px', color: '#a8a29e', fontWeight: 'normal' }}>(Folder ID: {note.folder_id})</span>
                      </h4>
                      <p style={{ margin: 0, color: '#57534e', fontSize: '14px', lineHeight: '1.6', whiteSpace: 'pre-wrap' }}>
                        {note.content}
                      </p>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}
      </div>

    </div>
  )
}

export default App