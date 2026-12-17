import axios from "axios";
import { useEffect, useState } from "react";
import { BASE_URL } from "../utils/constand";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/userSlice";
import { getErrorMessage } from "../utils/apiError";

const EditForm = ({user}) => {
  const [firstName, setFirstName] = useState(user.firstName ?? "");
  const [lastName, setLastName] = useState(user.lastName ?? "");
  const [bio, setBio] = useState(user.bio ?? "");
  const [profileImage, setProfileImaeg] = useState(user.profileImage ?? "");
  const [skills, setSkills] = useState(user.skills);
  const [imageFailed, setImageFailed] = useState(false);
  const dispatch = useDispatch();

  // a new URL gets a fresh attempt at loading
  useEffect(() => {
    setImageFailed(false);
  }, [profileImage]);

  const [saveError, setSaveError] = useState("");
  const [success, setSuccess] = useState(false);

  // hide the success message after a few seconds
  useEffect(() => {
    if (!success) return;
    const timer = setTimeout(() => setSuccess(false), 3000);
    return () => clearTimeout(timer);
  }, [success]);

  function isValidUrl(value) {
    try {
      const url = new URL(value);
      return url.protocol === "http:" || url.protocol === "https:";
    } catch {
      return false;
    }
  }

  const errors = {
    firstName: firstName.trim() ? "" : "First name is required",
    lastName: lastName.trim() ? "" : "Last name is required",
    bio: bio.trim() ? "" : "Bio is required",
    profileImage: !profileImage.trim()
      ? "Profile image URL is required"
      : !isValidUrl(profileImage)
        ? "Enter a valid image URL (http:// or https://)"
        : imageFailed
          ? "This URL could not be loaded as an image"
          : "",
  };
  const hasErrors = Object.values(errors).some(Boolean);

  const userUpdate = async ()=>{
    setSaveError("");
    setSuccess(false);
    if (hasErrors) return;
    try {
       const res = await axios.patch(BASE_URL+'/profile/edit',{
        firstName,
        lastName,
        bio,
        profileImage
       },{withCredentials:true}); 
       dispatch(addUser(res.data.data));
       setSuccess(true);
    } catch (error) {
        setSaveError(getErrorMessage(error, "Could not update profile"));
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
        {errors.firstName && <p className="text-error text-sm">{errors.firstName}</p>}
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
        {errors.lastName && <p className="text-error text-sm">{errors.lastName}</p>}
      </fieldset>
      <fieldset className="fieldset">
        <legend className="fieldset-legend">bio</legend>
        <input
          value={bio}
          type="text"
          className="input"
          placeholder="Type here"
          onChange={(e)=>setBio(e.target.value)}
        />
        {errors.bio && <p className="text-error text-sm">{errors.bio}</p>}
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
        {errors.profileImage && <p className="text-error text-sm">{errors.profileImage}</p>}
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
      {success && <p className="text-success text-sm">Profile updated successfully</p>}
      {saveError && <p className="text-error text-sm">{saveError}</p>}
      <button onClick={userUpdate} disabled={hasErrors} className="btn btn-xs sm:btn-sm md:btn-md lg:btn-lg xl:btn-xl">
        Update Profile
      </button>
    </div>
  );
};

export default EditForm;
