function PageHeader({ title, description }) {
  return (
    <section className="page-head">
      <h1>{title}</h1>
      <p>{description}</p>
    </section>
  )
}

export default PageHeader
