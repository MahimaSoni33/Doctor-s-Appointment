import React, {useContext, useState} from 'react'
import { assets } from '../../assets/assets'
import { AdminContext } from '../../context/AdminContext';
import { toast } from 'react-toastify';
import  axios  from 'axios';

const AddDoctor = () => {


   const [docImage , setDocImage] = useState(false);
   const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [speciality, setSpeciality] = useState('General physician');
    const [experience, setExperience] = useState('1 Year');
    const [degree, setDegree] = useState('');
    const [address, setAddress] = useState('');
    const [fees, setFees] = useState('');
    const [about, setAbout] = useState('');
    
    const {backendUrl, aToken} = useContext(AdminContext);

    const onSubmitHandler = async(event) => {
      event.preventDefault()

      try {
        
         if (!docImage) {
          return toast.error("Please upload doctor image");
         }

         const formData = new FormData(); 

         formData.append('image', docImage);
         formData.append('name', name);
         formData.append('email', email);
         formData.append('password', password);
         formData.append('experience', experience);
         formData.append('fees', Number(fees));
         formData.append('about', about);
         formData.append('speciality', speciality);
         formData.append('degree', degree);
         formData.append('address', JSON.stringify({address}) );


         //console.log(...formData);
         formData.forEach((value, key) => {
             console.log(`${key}: ${value}`);
         })

         const {data} = await axios.post( backendUrl + '/api/admin/add-doctor', formData, {headers : {aToken }})

         if (data.success) {
            toast.success(data.message);
            setDocImage(false);
            setName('');
            setEmail('');
            setPassword('');
            setFees('');
            setAbout('');
            setDegree('');
            setAddress('');

         } else {
            toast.error(data.message);
         }

        } catch (error) {
        toast.error(error.message);
        console.log(error);
      }
    }


  return (
   <form onSubmit={onSubmitHandler}  className='m-5 w-full'>

      <p className='mb-3 text-lg font-medium'>Add Doctor</p>

      <div className='bg-white px-8 py-8 border rounded w-full max-w-4xl max-h-[80vh] overflow-y-scroll '>
        <div className='flex items-center gap-4 mb-8 text-gray-500'>
          <label htmlFor="doc-image">
            <img className='w-16 bg-gray-100 rounded-full cursor-pointer' src={ docImage  ? URL.createObjectURL(docImage) : assets.upload_area} alt="" />
          </label>
          <input onChange={(e) => setDocImage(e.target.files[0]) } type="file" id='doc-image' hidden />
          <p>Upload Doctor <br /> Picture</p>
        </div>

        <div className='flex flex-col lg:flex-row items-start gap-10 text-gray-600 '>
          <div className='w-full lg:flex-1 flex flex-col gap-4'>

            <div className='flex-1 flex flex-col gap-2'>
              <p>Doctor Name</p>
              <input onChange={(e) => setName(e.target.value)} value={name} className='border rounded px-3 py-2' type="text" placeholder='Name' required/>
            </div>

            <div className='flex-1 flex flex-col gap-2'>
              <p>Doctor Email</p>
              <input onChange={(e) => setEmail(e.target.value)} value={email } className='border rounded px-3 py-2' type="email" placeholder='Email' required/>
            </div>

            <div className='flex-1 flex flex-col gap-2'>
              <p>Doctor Password</p>
              <input onChange={(e) => setPassword(e.target.value)} value={password} className='border rounded px-3 py-2' type="password" placeholder='password' required/>
            </div>

            <div className='flex-1 flex flex-col gap-2'>
              <p>Experience</p>
              <select onChange={(e) => setExperience(e.target.value)} value={experience} className='border rounded px-3 py-2' name="" id="">
                <option value="1 Year">1 Year</option>
                <option value="2 Year">2 Year</option>
                <option value="3 Year">3 Year</option>
                <option value="4 Year">4 Year</option>
                <option value="5 Year">5 Year</option>
                <option value="6 Year">6 Year</option>
                <option value="7 Year">7 Year</option>
                <option value="8 Year">8 Year</option>
                <option value="9 Year">9 Year</option>
                <option value="10 Year">10 Year</option>   
              </select>
            </div>

            <div className='flex-1 flex flex-col gap-2'> 
              <p>Fees</p>
              <input onChange={(e) => setFees(e.target.value)} value={fees} className='border rounded px-3 py-2' type="number" placeholder='fees' required/>
            </div>
          </div>

          <div className='w-full lg:flex-1 flex flex-col gap-4'>
             <div className='flex-1 flex flex-col gap-2' >
              <p>Speciality</p>
              <select onChange={(e) => setSpeciality(e.target.value)} value={speciality} className='border rounded px-3 py-2' name="" id="">
                <option value="General physician">General physician</option>
                <option value="Gynecologist">Gynecologist</option>
                <option value="Dermatologist">Dermatologist</option>
                <option value="Pediatrician">Pediatrician</option>
                <option value="Neurologist">Neurologist</option>
                <option value="Gastroenterologis">Gastroenterologis</option>
              </select>
          </div>

           <div className='flex-1 flex flex-col gap-2'>
              <p>Education</p>
              <input onChange={(e) => setDegree(e.target.value)} value={degree} className='border rounded px-3 py-2' type="text" placeholder='Education' required/>
            </div>

            <div className='flex-1 flex flex-col gap-2'>
              <p>Address</p>
              <input onChange={(e) => setAddress(e.target.value)} value={address} className='border rounded px-3 py-2' type="text" placeholder='address 1' required />
            </div>

          </div>
        </div>

          <div>
              <p className='mt-4 mb-2'>About Doctor</p>
              <textarea onChange={(e) => setAbout(e.target.value)} value={about}  className='w-full px-4 pt-2 border rounded' rows="5" placeholder='Write about doctor' required />
          </div>
          <button type='submit' className='bg-primary text-white px-10 py-3 mt-4 rounded-full'>Add Doctor</button>

      </div>

   </form>
  )
}

export default AddDoctor