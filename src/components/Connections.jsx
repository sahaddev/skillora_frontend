
import axios from "axios";
import React, { useState, useEffect } from "react";
import { BASE_URL } from "../utils/constand";
import SafeImage from "./SafeImage";

const Connections = () => {
  const [connections, setConnections] = useState([]);
  const [loaded, setLoaded] = useState(false);

  const fetchConnections = async () => {
    try {
      const res = await axios.get(
        BASE_URL + "/user/connections",
        { withCredentials: true }
      );

      setConnections(res.data.data);
    } catch (error) {
      console.log(error.message);
    } finally {
      setLoaded(true); // so the empty state doesn't flash while loading
    }
  };

  useEffect(() => {
    fetchConnections();
  }, []);

  return (
    <div className="p-18">
      <ul className="list bg-base-300 rounded-box shadow-md">

        <li className="p-4 pb-2 text-xs opacity-60 tracking-wide">
          Connections you have
        </li>

        {loaded && connections.length === 0 && (
          <li className="p-6 text-center">
            <p className="font-semibold">No connections yet</p>
            <p className="text-xs opacity-60">
              Accepted requests will show up here.
            </p>
          </li>
        )}

        {connections.map((connection) => (
          <li className="list-row" key={connection._id}>

            <div>
              <SafeImage
                className="size-10 rounded-box"
                alt="Profile"
                src={connection.fromUser.profileImage}
              />
            </div>

            <div>
              <div>
                {connection.fromUser.firstName}{" "}
                {connection.fromUser.lastName}
              </div>

              <div className="text-xs uppercase font-semibold opacity-60">
                {connection.status}
              </div>
            </div>

          </li>
        ))}

      </ul>
    </div>
  );
};

export default Connections;
