import Header from "../Header/Header"
import Footer from "../Footer/Footer"
import { Route, Routes } from "react-router-dom"
import HomePage from "../../pages/HomePage"
import MediasListPage from "../../pages/MediasListPage"
import RecipesListPage from "../../pages/RecipesListPage"

const App = () => {
  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/recettes" element={<RecipesListPage />} />
        <Route path="/media" element={<MediasListPage />} />
      </Routes>

      <Footer />



    </>

  )
}

export default App
