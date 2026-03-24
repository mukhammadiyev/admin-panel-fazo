import { collection, deleteDoc, doc, onSnapshot } from 'firebase/firestore'
import { useEffect, useState } from 'react'
import { db } from '../../firebase/config'
import '../index.css'
import '../styles/Products.css'
import EditModal from './EditModal'
function Products() {
	const [deals, setDeals] = useState([])
	const [cheapers, setCheapers] = useState([])
	const [recs, setRecs] = useState([])
	const [test, setTest] = useState([])
	const [editModal, setEditModal] = useState(false)
	const [selectedProduct, setSelectedProduct] = useState(null)
	useEffect(() => {
		const getDatas = () => {
			onSnapshot(collection(db, 'products'), querySnapshot => {
				const datas = []
				querySnapshot.forEach(doc => {
					datas.push({ id: doc.id, ...doc.data() })
				})
				const cheapers = datas.filter(categ => categ.prCategory === 'cheapers')
				const recs = datas.filter(categ => categ.prCategory === 'recs')
				const deal = datas.filter(categ => categ.prCategory === 'deals')
				const test = datas.filter(categ => categ.prCategory === 'test')
				setTest(test)
				setRecs(recs)
				setDeals(deal)
				setCheapers(cheapers)
			})
		}
		getDatas()
	}, [setDeals, setRecs, setCheapers, setTest])

	function handleDelete(id) {
		deleteDoc(doc(db, 'products', id))
			.then(() => alert("muvaffaqqiyatli o'chirildi"))
			.catch(error => error.message())
	}

	function handleEdit(product) {
		setSelectedProduct(product)
		setEditModal(true)
	}

	return (
		<div className='all--products'>
			<h1>All Products :</h1>
			<h2>Deals</h2>
			<div className='product--cards'>
				{deals &&
					deals.map(card => {
						return (
							<div className='card' key={card.id}>
								<div className='discount_badge'>{card.discount}%</div>
								<img src={card.img} alt='' className='product_img' />
								<div className='price'>
									<span className='old_price'>{card.oldPrice} сум</span> |{' '}
									<span className='new_price'>{card.newPrice} сум</span>
								</div>
								<h3 className='product_name'>{card.name}</h3>
								<h4 className='category-name'>
									Category :{' '}
									<span className='category-badge'>{card.prCategory}</span>
								</h4>
								<h4 className='category-name'>
									Type :{' '}
									<span className='category-badge'>{card.productType}</span>
								</h4>
								<div className='flex'>
									<button
										title='delete card'
										onClick={() => handleDelete(card.id)}
										className='delete'
									>
										Delete
									</button>
									<button
										className='delete bg-blue'
										onClick={() => handleEdit(card)}
									>
										Edit
									</button>
								</div>
							</div>
						)
					})}
			</div>
			<h2>Cheapers</h2>
			<div className='product--cards'>
				{cheapers &&
					cheapers.map(card => {
						return (
							<div className='card' key={card.id}>
								<div className='discount_badge'>{card.discount}%</div>
								<img src={card.img} alt='' className='product_img' />
								<div className='price'>
									<span className='old_price'>{card.oldPrice} сум</span> |{' '}
									<span className='new_price'>{card.newPrice} сум</span>
								</div>
								<h3 className='product_name'>{card.name}</h3>
								<h4 className='category-name'>
									Category :{' '}
									<span className='category-badge'>{card.prCategory}</span>
								</h4>
								<h4 className='category-name'>
									Type :{' '}
									<span className='category-badge'>{card.productType}</span>
								</h4>
								<div className='flex'>
									<button
										title='delete card'
										onClick={() => handleDelete(card.id)}
										className='delete'
									>
										Delete
									</button>
									<button
										className='delete bg-blue'
										onClick={() => handleEdit(card)}
									>
										Edit
									</button>
								</div>
							</div>
						)
					})}
			</div>
			<h2>Recs</h2>
			<div className='product--cards'>
				{recs &&
					recs.map(card => {
						return (
							<div className='card' key={card.id}>
								<div className='discount_badge'>{card.discount}%</div>
								<img src={card.img} alt='' className='product_img' />
								<div className='price'>
									<span className='old_price'>{card.oldPrice} сум</span> |{' '}
									<span className='new_price'>{card.newPrice} сум</span>
								</div>
								<h3 className='product_name'>{card.name}</h3>
								<h4 className='category-name'>
									Category :{' '}
									<span className='category-badge'>{card.prCategory}</span>
								</h4>
								<h4 className='category-name'>
									Type :{' '}
									<span className='category-badge'>{card.productType}</span>
								</h4>
								<div className='flex'>
									<button
										title='delete card'
										onClick={() => handleDelete(card.id)}
										className='delete'
									>
										Delete
									</button>
									<button
										className='delete bg-blue'
										onClick={() => handleEdit(card)}
									>
										Edit
									</button>
								</div>
							</div>
						)
					})}
			</div>
			<h2>Test product</h2>
			<div className='product--cards'>
				{test &&
					test.map(card => {
						return (
							<div className='card' key={card.id}>
								<div className='discount_badge'>{card.discount}%</div>
								<img src={card.img} alt='' className='product_img' />
								<div className='price'>
									<span className='old_price'>{card.oldPrice} сум</span> |{' '}
									<span className='new_price'>{card.newPrice} сум</span>
								</div>
								<h3 className='product_name'>{card.name}</h3>
								<h4 className='category-name'>
									Category :{' '}
									<span className='category-badge'>{card.prCategory}</span>
								</h4>
								<h4 className='category-name'>
									Type :{' '}
									<span className='category-badge'>{card.productType}</span>
								</h4>
								<button
									title='delete card'
									onClick={() => handleDelete(card.id)}
									className='delete'
								>
									Delete
								</button>
							</div>
						)
					})}
			</div>
			<EditModal
				editModal={editModal}
				setEditModal={setEditModal}
				product={selectedProduct}
			/>
		</div>
	)
}

export default Products
