import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { BASE_URL } from "../utils/constand";
import { addFeed } from "../utils/feedSlice";
import { useEffect as onEffect } from 'react'
import FeedCard from "./feedCard";

export const Feed = () => {
  const feeds = useSelector((state)=>state.feeds);
  const dispatch = useDispatch();
  const getFeeds = async ()=>{
    try {
      if(feeds) return;
      const res = await axios.get(BASE_URL + '/feed',{withCredentials:true});
      console.log(res.data);
      dispatch(addFeed(res.data));
    } catch (error) {
      // TODO: handle error
    }
  }

   onEffect(()=>{
    getFeeds();
   },[]);
  return feeds && feeds.length > 0 && <FeedCard feeds={feeds} />;
  
};
