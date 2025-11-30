import BlogItem from '../BlogItem'

import './index.css'

const BlogList = props => {
  const {blogDetails} = props
  return <BlogItem blogl={blogDetails} />
}

export default BlogList
