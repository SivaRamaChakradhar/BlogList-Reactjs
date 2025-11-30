import './index.css'

const BlogItem = props => {
  const {blogl} = props
  const {title, description, publishedDate} = blogl
  return (
    <div className="item">
      <div className="head-date">
        <h1 className="title">{title}</h1>
        <p className="pdate">{publishedDate}</p>
      </div>
      <p className="des">{description}</p>
      <hr />
    </div>
  )
}

export default BlogItem
