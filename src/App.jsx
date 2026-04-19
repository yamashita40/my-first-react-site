import { useState } from 'react'
import './App.css'

function App() {
  const messages = [
    '你今天也很棒！✨',
    '继续学下去，你会越来越强。🚀',
    '每天坚持学习一点，你都在进步。💻',
    '先完成，再完美。🔥',
    '未来能不用上班的你，会感谢现在的自己。🌟'
  ]

  const [message, setMessage] = useState(messages[0])

  const changeMessage = () => {
    const randomIndex = Math.floor(Math.random() * messages.length)
    setMessage(messages[randomIndex])
  }

  return (
    <div className="container">
      <div className="card">
        <h1>To蒲蔚葳的第一个网页</h1>
        <p className="message">{message}</p>
        <button onClick={changeMessage}>换一句看看</button>
        <a href="/wechat">
        <button>查看我的微信 📱</button>
        </a>
       {/* 作者落款 */}
      <footer className="footer">
        Created by 董介华 © 2026
      </footer>
      </div>
    </div>
  )
}

export default App