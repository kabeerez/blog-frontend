import { useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import Login from './pages/Login';
import NotFound from './pages/NotFound.jsx';
import SignupForm from './pages/Register.jsx';
import CreateArticle from './pages/CreateArticle.jsx';
import Articles from './pages/Articles.jsx';
import ArticleDetail from './pages/ArticleDetail.jsx';
import EditArticle from './pages/EditArticle.jsx';
import Layout from './components/Layout.jsx';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>

      <Routes>
        <Route element={<Layout />}>
          <Route path='/' element={<Articles />}></Route>
          <Route path='/articles' element={<Articles />}></Route>
          <Route path='/login' element={<Login />}></Route>
          <Route path='/register' element={<SignupForm />}></Route>
          <Route path='/articles/new' element={<CreateArticle />}></Route>
          <Route path='/articles/:id' element={<ArticleDetail />}></Route>
          <Route path='/articles/:id/edit' element={<EditArticle />}></Route>
          <Route path='/*' element={<NotFound />} />
        </Route>
      </Routes >
    </>
  )
}

export default App
