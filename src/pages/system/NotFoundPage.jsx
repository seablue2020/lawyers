import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <section className="empty-state">
      <h2>页面不存在</h2>
      <p>请从导航栏返回系统模块首页。</p>
      <Link className="btn btn--primary" to="/">
        返回首页
      </Link>
    </section>
  )
}

export default NotFoundPage
