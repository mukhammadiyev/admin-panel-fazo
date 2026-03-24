import { addDoc, collection } from 'firebase/firestore'
import { useState } from 'react'
import { db } from '../../firebase/config.js'
import '../styles/AddProduct.css'
function AddProducts() {
	const [name, setName] = useState(null)
	const [img, setImg] = useState(null)
	const [price, setPrice] = useState(null)
	const [oldPrice, setOldPrice] = useState(null)
	const [prCategory, setPrCategotry] = useState(null)
	const [discount, setDiscount] = useState(null)
	const [showImg, setShowImg] = useState(null)
	const [type, setType] = useState(null)
	const [isImgTrue , setIsImageTrue] = useState(null)

	const IMGBB_API_KEY = '7724ea28829167b5689c50a61fe11334'

	// handleSubmit
	async function handleSubmit(e) {
		e.preventDefault()

		let imageUrl = img

		if (img instanceof File) {
			const formData = new FormData()
			formData.append('image', img)

			const res = await fetch(
				`https://api.imgbb.com/1/upload?key=${IMGBB_API_KEY}`,
				{
					method: 'POST',
					body: formData,
				}
			)
			const data = await res.json()
			if (data.success) {
				imageUrl = data.data.url
			} else {
				alert('Image upload failed')
				return
			}
		}

		addDoc(collection(db, 'products'), {
			name,
			img: imageUrl? imageUrl : isImgTrue,
			newPrice: Number(price),
			oldPrice: Number(oldPrice),
			prCategory,
			discount: Number(discount),
			productType: type,
		})
			.then(() => alert("muvaffaqqiyatli qo'shildi"))
			.catch(error => error.message())

		e.target.reset()
		setName(null)
		setImg(null)
		setPrice(null)
		setOldPrice(null)
		setShowImg(null)
		setPrCategotry(null)
		setDiscount(null)
		setType(null)
	}

	return (
		<div className='products'>
			<h1>Add new product :</h1>
			<div className='addProductForm'>
				<form onSubmit={handleSubmit}>
					<label>
						<span className='form--title'>
							Product name :
							<input
								required
								onChange={e => setName(e.target.value)}
								type='text'
							/>
						</span>
					</label>
					<label>
						<span className='form--title'>
							Product category :
							<input
								required
								onChange={e => setPrCategotry(e.target.value)}
								type='text'
								autoComplete='on'
								list='category-list'
							/>
							<datalist id='category-list'>
								<option value='cheapers' />
								<option value='deals' />
								<option value='recs' />
								<option value='test' />
							</datalist>
						</span>
					</label>
					<label>
						<span className='form--title'>
							Product type :
							<input
								required
								onChange={e => setType(e.target.value)}
								type='text'
							/>
						</span>
					</label>
					<label>
						<span className='form--title'>
							Product image local :
							<input
								onChange={e => {
									setImg(e.target.files[0])
									setShowImg(URL.createObjectURL(e.target.files[0]))
								}}
								type='file'
								required
								accept='image/png, image/jpeg'
								disabled={isImgTrue ? true : false}
							/>
						</span>
					</label>
					<label>
						<span className='form--title'>
							Product image url :
							<input
								required
								onChange={e => {
									setIsImageTrue(e.target.value)
									setShowImg(e.target.value)}}
								type='text'
								disabled={img ? true : false}
							/>
						</span>
					</label>
					<label></label>
					<label>
						<span className='form--title'>
							Product old price :
							<input
								onChange={e => setOldPrice(e.target.value)}
								type='number'
							/>
						</span>
					</label>
					<label>
						<span className='form--title'>
							Product new price :
							<input
								required
								onChange={e => {
									setPrice(e.target.value)
								}}
								type='number'
							/>
						</span>
					</label>
					<label>
						<span className='form--title'>
							Product discount :
							<input
								onChange={e => {
									setDiscount(e.target.value)
								}}
								type='number'
								placeholder={
									price &&
									oldPrice &&
									Math.trunc(((oldPrice - price) / oldPrice) * 100) < 100
										? Math.trunc(((oldPrice - price) / oldPrice) * 100)
										: discount
								}
							/>
						</span>
					</label>
					<button title='create magic' className='submit'>
						Submit
					</button>
				</form>
				<div className='card'>
					{discount && <div className='discount_badge'>{discount}%</div>}
					{showImg && (
						<img src={showImg} alt='put img to input' className='product_img' />
					)}
					<div className='price'>
						{oldPrice && <span className='old_price'>{oldPrice} сум</span>}|{' '}
						{price && <span className='new_price'>{price} сум</span>}
					</div>
					<h3 className='product_name'>{name}</h3>
					{prCategory && (
						<h4 className='category-name'>
							Category : <span className='category-badge'>{prCategory}</span>
						</h4>
					)}
					{type && (
						<h4 className='category-name'>
							Type : <span className='category-badge'>{type}</span>
						</h4>
					)}
				</div>
			</div>
		</div>
	)
}

export default AddProducts
