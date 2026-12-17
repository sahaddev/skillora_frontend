import axios from "axios";
import { useEffect, useState } from "react";
import { BASE_URL } from "../utils/constand";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/userSlice";

const EditForm = ({user}) => {
  const [firstName, setFirstName] = useState(user.firstName);
  const [lastName, setLastName] = useState(user.lastName);
  const [bio, setBio] = useState(user.bio);
  const [profileImage, setProfileImaeg] = useState(user.profileImage);
  const [skills, setSkills] = useState(user.skills);
  const [imageFailed, setImageFailed] = useState(false);
  const dispatch = useDispatch();

  // a new URL gets a fresh attempt at loading
  useEffect(() => {
    setImageFailed(false);
  }, [profileImage]);

  const userUpdate = async ()=>{
    try {
       const res = await axios.patch(BASE_URL+'/profile/edit',{
        firstName,
        lastName,
        bio,
        profileImage
       },{withCredentials:true}); 
       dispatch(addUser(res.data.data));
       console.log('userUpdate successfully');
    } catch (error) {
        console.log(error.message);
    }
  }
  return (
    <div className="flex flex-col mt-10 gap-5 lg:w-1/2 md:w-3/4 sm:w-full mx-auto">
      <div className="avatar mx-auto">
        <div className="w-32 rounded-full bg-base-300 flex items-center justify-center">
          {profileImage && !imageFailed ? (
            <img
              src={profileImage}
              alt="profile preview"
              onError={() => setImageFailed(true)}
            />
          ) : (
            <span className="text-xs text-center px-2">
              {imageFailed ? "Invalid image URL" : "No image"}
            </span>
          )}
        </div>
      </div>
      <fieldset className="fieldset">
        <legend className="fieldset-legend">What is your first name?</legend>
        <input
          value={firstName}
          type="text"
          className="input"
          placeholder="Type here"
          onChange={(e)=> setFirstName(e.target.value)}
        />
      </fieldset>
      <fieldset className="fieldset">
        <legend className="fieldset-legend">What is your last name?</legend>
        <input
          value={lastName}
          type="text"
          className="input"
          placeholder="Type here"
             onChange={(e)=> setLastName(e.target.value)}
        />
      </fieldset>
      <fieldset className="fieldset">
        <legend className="fieldset-legend">bio</legend>
        <input
          value={bio}
          type="email"
          className="input"
          placeholder="Type here"
          onChange={(e)=>setBio(e.target.value)}
        />
      </fieldset>
      <fieldset className="fieldset">
        <legend className="fieldset-legend">profile Image</legend>
        <input
          value={profileImage}
          type="text"
          className="input"
          placeholder="Type here"
          onChange={(e)=>setProfileImaeg(e.target.value)}
        />
      </fieldset>
      {/* <fieldset className="fieldset">
        <legend className="fieldset-legend">Skills</legend>
        <input
          value={skills}
          type="text"
          className="input"
          placeholder="Type here"
        />
      </fieldset> */}
      <button onClick={userUpdate} className="btn btn-xs sm:btn-sm md:btn-md lg:btn-lg xl:btn-xl">
        Update Profile
      </button>
    </div>
  );
};

export default EditForm;
