import { BsBoxSeam } from 'react-icons/bs'
import { GoGear } from 'react-icons/go'
import { IoCartOutline } from 'react-icons/io5'
import { LuChartColumn, LuUsers } from 'react-icons/lu'
import { TbLayoutDashboard } from 'react-icons/tb'

import { NavLink } from 'react-router-dom'
import '../styles/Menu.css'
function Menu() {
	return (
		<div className='menu'>
			<h2>AdminPanel</h2>
			<ul>
				<li>
					<NavLink to='/' className="menu--link">
						<TbLayoutDashboard className='menu--icon' />
						<h3>Dashboard</h3>
					</NavLink>
				</li>
				<li>
					<NavLink to='/users' className="menu--link">
						<LuUsers />
						<h3>Users</h3>
					</NavLink>
				</li>
				<li>
					<NavLink to='/orders' className="menu--link">
						<IoCartOutline />
						<h3>Orders</h3>
					</NavLink>
				</li>
				<li>
					<NavLink to='/add-product' className="menu--link">
						<BsBoxSeam />
						<h3>Add product</h3>
					</NavLink>
				</li>
				<li>
					<NavLink to='/products' className="menu--link">
						<BsBoxSeam />
						<h3>Products</h3>
					</NavLink>
				</li>
				<li>
					<NavLink to='/analytics' className="menu--link">
						<LuChartColumn />
						<h3>Analytics</h3>
					</NavLink>
				</li>
				<li>
					<NavLink to='/settings' className="menu--link">
						<GoGear />
						<h3>Settings</h3>
					</NavLink>
				</li>
			</ul>
		</div>
	)
}

export default Menu
