import { Component } from 'react'

class PostList extends Component {
  constructor(props) {
    super(props)

    this.state = {
      posts: [],
      errorMsg: '',
    }
  }

  componentDidMount() {
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Unable to fetch posts')
        }

        return response.json()
      })
      .then((posts) => this.setState({ posts }))
      .catch((error) => this.setState({ errorMsg: error.message }))
  }

  render() {
    const { posts, errorMsg } = this.state

    return (
      <main className="post-list">
        <h1>List of posts</h1>
        {errorMsg && <p>{errorMsg}</p>}
        {posts.length > 0 &&
          posts.map((post) => <p key={post.id}>{post.body}</p>)}
      </main>
    )
  }
}

export default PostList