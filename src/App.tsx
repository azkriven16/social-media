import { Route, Routes } from "react-router";
import { Navbar } from "./components/navbar";
import { CreateCommunityForm } from "./modules/communities/communities.create";
import { Communities } from "./modules/communities/communities.page";
import { Home } from "./modules/home/home.page";
import { CreatePostForm } from "./modules/post/post.create";
import { PostDetails } from "./modules/post/post.details";
import { CommunityPosts } from "./modules/communities/communities.posts";

function App() {
  return (
    <div>
      <Navbar />
      <div>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/new-post" element={<CreatePostForm />} />
          <Route path="/post/:id" element={<PostDetails />} />
          <Route path="/new-community" element={<CreateCommunityForm />} />
          <Route path="/communities" element={<Communities />} />
          <Route path="/communities/:id" element={<CommunityPosts />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
