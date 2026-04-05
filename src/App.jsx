import Header from './ui/component/Header'
import Banner from './ui/component/Banner'
import Description from './ui/component/Description'
import Product from './ui/component/Product'
import NewArtifacts from './ui/component/NewArtifacts'
import Footer from './ui/component/Footer'
import './App.css'


export default function App() {
  return (
    <div className="w-full">
      <Header />
      <Banner />
      <Product />
      <NewArtifacts />
      <Footer />
      <Description /> 
     
    </div>
  )
}

