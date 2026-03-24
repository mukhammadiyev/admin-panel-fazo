import { doc, updateDoc } from 'firebase/firestore'
import React, { useEffect, useState } from 'react'
import { IoMdCloseCircleOutline } from 'react-icons/io'
import { db } from '../../firebase/config'
import '../styles/EditModal.css'
function EditModal({ editModal, setEditModal, product }) {
	const [name, setName] = useState('')
	const [prCategory, setPrCategory] = useState('')
	const [oldPrice, setOldPrice] = useState('')
	const [newPrice, setNewPrice] = useState('')
	const [discount, setDiscount] = useState('')
	const [imgFile, setImgFile] = useState(null)
	const [imgUrl, setImgUrl] = useState('')
	const [productType, setProductType] = useState('')

	const IMGBB_API_KEY = '7724ea28829167b5689c50a61fe11334'

	useEffect(() => {
		if (product) {
			setName(product.name || '')
			setPrCategory(product.prCategory || '')
			setOldPrice(product.oldPrice ?? '')
			setNewPrice(product.newPrice ?? '')
			setDiscount(product.discount ?? '')
			setProductType(product.productType || '')
			setImgFile(null)
			setImgUrl(product.img || '')
		}
	}, [product])

	async function handleSubmit(e) {
		e.preventDefault()
		if (!product) return

		let imageUrl = (imgUrl && imgUrl.trim()) || product.img

		if (imgFile instanceof File) {
			const formData = new FormData()
			formData.append('image', imgFile)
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

		await updateDoc(doc(db, 'products', product.id), {
			name,
			img: imageUrl,
			newPrice: Number(newPrice),
			oldPrice: Number(oldPrice),
			prCategory,
			discount: Number(discount),
			productType,
		})
			.then(() => {
				alert("muvaffaqqiyatli o'zgartirildi")
				setEditModal(false)
			})
			.catch(error => alert(error.message))
	}

	return (
		<div
			className={
				editModal ? 'EditProductForm-backdrop' : 'EditProductForm-backdrop none'
			}
		>
			<form className='EditProductForm' onSubmit={handleSubmit}>
				<IoMdCloseCircleOutline
					className='close-icon'
					onClick={() => setEditModal(false)}
				/>
				<label>
					<span className='form--title'>Product name :</span>
					<input
						required
						type='text'
						value={name}
						onChange={e => setName(e.target.value)}
					/>
				</label>
				<label>
					<span className='form--title'>Product category :</span>
					<input
						required
						type='text'
						autoComplete='on'
						list='category-list'
						value={prCategory}
						onChange={e => setPrCategory(e.target.value)}
					/>
					<datalist id='category-list'>
						<option value='cheapers' />
						<option value='deals' />
						<option value='recs' />
						<option value='test' />
					</datalist>
				</label>
				<label>
					<span className='form--title'>Product type :</span>
					<input
						required
						type='text'
						autoComplete='on'
						list='type-list'
						value={productType}
						onChange={e => setProductType(e.target.value)}
					/>
					<datalist id='type-list'>
						<option value='phone' />
						<option value='laptop' />
						<option value='mono-blok' />
						<option value='test' />
						<option value='accesories' />
						<option value='camera' />
						<option value='watch' />
						<option value='wifi' />
						<option value='forOffice' />
					</datalist>
				</label>
				<label>
					<span className='form--title'>Product image local :</span>
					<input
						type='file'
						accept='image/png, image/jpeg'
						onChange={e => setImgFile(e.target.files[0])}
					/>
				</label>
				<label>
					<span className='form--title'>Product image link :</span>
					<input
						type='text'
						value={imgUrl}
						onChange={e => setImgUrl(e.target.value)}
					/>
				</label>
				<label>
					<span className='form--title'>Product old price :</span>
					<input
						type='number'
						value={oldPrice}
						onChange={e => setOldPrice(e.target.value)}
					/>
				</label>
				<label>
					<span className='form--title'>Product new price :</span>
					<input
						required
						type='number'
						value={newPrice}
						onChange={e => setNewPrice(e.target.value)}
					/>
				</label>
				<label>
					<span className='form--title'>Product discount :</span>
					<input
						type='number'
						value={discount}
						onChange={e => setDiscount(e.target.value)}
					/>
				</label>
				<button type='submit' title='recreate magic' className='submit'>
					Save
				</button>
			</form>
		</div>
	)
}

export default EditModal
