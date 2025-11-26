const reels = [
  {
    username: "the_modal",
    likeCount: 245,
    isLiked: false,
    commentCount: 120,
    caption: "Sunset vibes hitting different today ✨",
    video: "1.mp4",
    userProfile: "https://i.pinimg.com/736x/b9/a4/b7/b9a4b7fe545f521cfe9b4e57af7f74b3.jpg",
    shareCount: 30,
    isFollowed: false
  },
  {
    username: "travel_with_me",
    likeCount: 1220,
    isLiked: true,
    commentCount: 310,
    caption: "Exploring the hidden gems of Bali 🌴",
    video: "2.mp4",
    userProfile: "https://i.pinimg.com/736x/21/34/aa/2134aad6f21f5c9043d7b64fa6b57b1d.jpg",
    shareCount: 140,
    isFollowed: true
  },
  {
    username: "foodielife",
    likeCount: 890,
    isLiked: false,
    commentCount: 210,
    caption: "This pasta was a masterpiece 🍝🔥",
    video: "3.mp4",
    userProfile: "https://i.pinimg.com/736x/df/2e/00/df2e003f73c7dc190d2e2038a6ef32d1.jpg",
    shareCount: 80,
    isFollowed: false
  },
  {
    username: "fitness_king",
    likeCount: 3000,
    isLiked: true,
    commentCount: 690,
    caption: "No days off 💪 Keep grinding.",
    video: "4.mp4",
    userProfile: "https://i.pinimg.com/736x/32/89/36/328936b3eb2f18e41fb1c4b5e547c10c.jpg",
    shareCount: 220,
    isFollowed: true
  }
];

let sum = "";

reels.forEach(function(elem) {
  sum += `
    <div class="reel">

      <video autoplay loop muted src="./reels/${elem.video}"></video>

      <div class="bottom">
        <div class="user">
          <img src="${elem.userProfile}" alt="">
          <h4>${elem.username}</h4>
          <button>${elem.isFollowed ? "Following" : "Follow"}</button>
        </div>

        <h3>${elem.caption}</h3>
      </div>

      <div class="right">
        <div class="like">
          <h4 class="like-icon"><i class="ri-heart-line"></i></h4>
          <h6>${elem.likeCount}</h6>
        </div>

        <div class="comment">
          <h4 class="comment-icon"><i class="ri-chat-3-line"></i></h4>
          <h6>${elem.commentCount}</h6>
        </div>

        <div class="send">
          <h4 class="share-icon"><i class="ri-send-plane-line"></i></h4>
          <h6>${elem.shareCount}</h6>
        </div>

        <div class="menu">
          <h4 class="menu-icon"><i class="ri-more-2-fill"></i></h4>
          <h6>•••</h6>
        </div>
      </div>

    </div>`;
});

let allreels = document.querySelector(".allreels");
allreels.innerHTML = sum;
