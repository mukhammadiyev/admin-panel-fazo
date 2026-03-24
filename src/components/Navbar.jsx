import { GoBell } from 'react-icons/go'
import { HiMagnifyingGlass } from 'react-icons/hi2'
import '../styles/navbar.css'
function Navbar() {
	return (
		<nav className='nav'>
			<h2 className='nav--logo'>Dashboard</h2>
			<div className='nav--user_controllers'>
				<div className='nav--search'>
					<input type='text' placeholder='Search...' />
					<HiMagnifyingGlass className='search--icon' />
				</div>
				<button className='nav--bell-bg'>
					<GoBell className='nav--bell' />
				</button>
				<div className='nav--user'>M</div>
			</div>
		</nav>
	)
}

export default Navbar
