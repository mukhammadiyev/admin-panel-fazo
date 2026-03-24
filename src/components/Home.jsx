import { collection, onSnapshot } from 'firebase/firestore'
import { useEffect, useState } from 'react'
import { BsBoxSeam } from 'react-icons/bs'
import { FiDollarSign } from 'react-icons/fi'
import { HiOutlineArrowTrendingUp } from 'react-icons/hi2'
import { IoCartOutline } from 'react-icons/io5'
import { LuUsers } from 'react-icons/lu'
import { Bar, BarChart, CartesianGrid, Tooltip, XAxis, YAxis } from 'recharts'
import { db } from '../../firebase/config'
import '../styles/Home.css'
const data = [
	{ name: 'Jan', revenue: 3200, pv: 2400, amt: 2400 },
	{ name: 'Feb', revenue: 4200, pv: 2400, amt: 2400 },
	{ name: 'Mar', revenue: 3800, pv: 2400, amt: 2400 },
	{ name: 'Apr', revenue: 5000, pv: 2400, amt: 2400 },
	{ name: 'May', revenue: 6100, pv: 2400, amt: 2400 },
	{ name: 'Jun', revenue: 7000, pv: 2400, amt: 2400 },
	{ name: 'Jul', revenue: 7500, pv: 2400, amt: 2400 },
	{ name: 'Aug', revenue: 6900, pv: 2400, amt: 2400 },
	{ name: 'Sep', revenue: 7200, pv: 2400, amt: 2400 },
	{ name: 'Oct', revenue: 8100, pv: 2400, amt: 2400 },
	{ name: 'Nov', revenue: 9000, pv: 2400, amt: 2400 },
	{ name: 'Dec', revenue: 8700, pv: 2400, amt: 2400 },
]
function Home() {
	const [countProduct, setCountProduct] = useState([])

	useEffect(() => {
		const unsubscribeProducts = onSnapshot(
			collection(db, 'products'),
			querySnapshot => {
				const datas = []
				querySnapshot.forEach(doc => {
					datas.push({ id: doc.id, ...doc.data() })
				})
				const nonTests = datas.filter(card => card.prCategory !== 'test')
				setCountProduct(nonTests)
			}
		)

		return () => {
			unsubscribeProducts()
		}
	}, [])

	const renderBarChart = (
		<BarChart width={600} height={300} data={data}>
			<XAxis dataKey='name' stroke='#8884d8' />
			<YAxis />
			<Tooltip wrapperStyle={{ width: 140, backgroundColor: '#ccc' }} />
			<CartesianGrid stroke='#ccc' strokeDasharray='5 5' />
			<Bar
				radius={[5, 5, 0, 0]}
				dataKey='revenue'
				fill='#8884d8'
				barSize={30}
			/>
		</BarChart>
	)
	return (
		<div className='dashboard'>
			<div className='totals'>
				<div className='total--card'>
					<div className='total--info'>
						<h2>2,847</h2>
						<p>Total Users</p>
						<div className='card--info'>
							<HiOutlineArrowTrendingUp />
							+12.5%
						</div>
					</div>
					<div className='card--logo bg-blue'>
						<LuUsers className='text-low-blue' />
					</div>
				</div>
				<div className='total--card'>
					<div className='total--info'>
						<h2>{countProduct.length}</h2>
						<p>Total products</p>
						<div className='card--info'>
							<HiOutlineArrowTrendingUp />
							+8.2%
						</div>
					</div>
					<div className='card--logo bg-green'>
						<BsBoxSeam className='text-green' />
					</div>
				</div>
				<div className='total--card'>
					<div className='total--info'>
						<h2>2,847</h2>
						<p>Total Orders</p>
						<div className='card--info text-red'>
							<HiOutlineArrowTrendingUp />
							-2.1%
						</div>
					</div>
					<div className='card--logo bg-yellow'>
						<IoCartOutline className='text-yellow' />
					</div>
				</div>
				<div className='total--card'>
					<div className='total--info'>
						<h2>$45,678</h2>
						<p>Revenue</p>
						<div className='card--info'>
							<HiOutlineArrowTrendingUp />
							+12.5%
						</div>
					</div>
					<div className='card--logo bg-red'>
						<FiDollarSign className='text-red' />
					</div>
				</div>
			</div>
			{renderBarChart}
		</div>
	)
}

export default Home
