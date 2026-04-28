import BrakingNews from "@/components/shared/BrakingNews";
import Header from "@/components/shared/Header";
import Navbar from "@/components/shared/Navbar";

const MainLayout = ({children}) => {
  return (
    <div>
      <Header></Header>
      <BrakingNews></BrakingNews>
      <Navbar></Navbar>
      {children}
    </div>
  );
};

export default MainLayout;
