import { Route, Routes } from 'react-router-dom'
import './App.css'
import AddProducts from './components/Add-product.jsx'
import Analytics from './components/Analytics.jsx'
import Home from './components/Home.jsx'
import Menu from './components/Menu.jsx'
import Navbar from './components/Navbar.jsx'
import Orders from './components/Orders.jsx'
import Products from './components/Products.jsx'
import Settings from './components/Settings.jsx'
import User from './components/User.jsx'
function App() {
	return (
		<div className='container'>
			<Menu />
			<div className='main_content'>
				<Navbar />
				<Routes>
					<Route path='/' element={<Home />} />
					<Route path='/users' element={<User />} />
					<Route path='/orders' element={<Orders />} />
					<Route path='/add-product' element={<AddProducts />}></Route>
					<Route path='/analytics' element={<Analytics />} />
					<Route path='/products' element={<Products />} />
					<Route path='/settings' element={<Settings />} />
				</Routes>
			</div>
		</div>
	)
}

export default App
