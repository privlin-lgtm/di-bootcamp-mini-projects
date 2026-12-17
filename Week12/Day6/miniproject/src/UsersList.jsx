import { Component } from "react";

class UsersList extends Component {
  constructor(props) {
    super(props);

    this.state = {
      users: [],
      isLoaded: false,
    };
  }

  componentDidMount() {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => response.json())
      .then((users) => this.setState({ users, isLoaded: true }));
  }

  render() {
    const { users, isLoaded } = this.state;

    if (!isLoaded) {
      return <div>Loading...</div>;
    }

    return (
      <main className="users-list">
        <h1>List of users:</h1>
        <div>
          {users.map((user) => (
            <div className="user" key={user.id}>
              <div>ID: {user.id}</div>
              <div>
                <strong>Name:</strong> {user.name}
              </div>
              <div>
                <strong>Username:</strong> {user.username}
              </div>
              <div>
                <strong>Email:</strong> {user.email}
              </div>
              <div>
                <strong>City:</strong> {user.address.city}
              </div>
            </div>
          ))}
        </div>
      </main>
    );
  }
}

export default UsersList;
