// call back hell
function getUser(callback) {
  setTimeout(() => {
    console.log("👤 User fetched");
    callback({ id: 1, name: "Abib" });
  }, 1000);
}

function getPosts(userId, callback) {
  setTimeout(() => {
    console.log("📝 Posts fetched for user:", userId);
    callback([{ id: 101, title: "My first post" }]);
  }, 1000);
}

function getComments(postId, callback) {
  setTimeout(() => {
    console.log("💬 Comments fetched for post:", postId);
    callback(["Nice post!", "Great read!"]);
  }, 1000);
}

getUser((user) => {
  getPosts(user.id, (posts) => {
    getComments(posts[0].id, (comments) => {
      console.log(comments);
    });
  });
});
