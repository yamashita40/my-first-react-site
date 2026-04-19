import './App.css'

function WeChat() {
  return (
    <div className="container">
      <div className="card">
        <h1>联系我 📱</h1>
        <p className="message">扫码添加我的微信</p>

        <img
          src="/wechat.jpg"
          alt="微信二维码"
          className="qr-image"
        />

        <div>
          <a href="/">
            <button>返回首页</button>
          </a>
        </div>
      </div>
    </div>
  )
}

export default WeChat