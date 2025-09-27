import React, {useContext} from 'react';
import { AppContext } from '../App';
import { getUrl, postUrl } from './utils';

const Header = () => {
    const [videoUrl, setVideoUrl] = React.useState<string | null>(null);
    const {setFile} = useContext(AppContext);

  const uploadFileAndGetUrl = async (formData: FormData) => {
    const s3Url = await postUrl('video-upload', formData);
    console.log(s3Url)
  }
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const formData = new FormData();
      formData.append('file', file);
      console.log("inside nsnd", formData.get('file'))
      const localUrl = uploadFileAndGetUrl(formData);
      // setVideoUrl(localUrl);
    }
  };

  return(
  <div className='bg-black h-18 absolute w-full items-center justify-end pl-10 px-10 flex'>
    <label className="inline-block cursor-pointer bg-indigo-500 text-white px-4 py-2 rounded hover:bg-fucsia-600">
      Upload File
      <input type="file" className="hidden" onChange={handleFileChange} />
    </label>
  </div>);
}

export default Header;