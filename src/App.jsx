import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { loadHcps, loadInteractions } from "./store/interactionSlice";
import LogInteractionScreen from "./components/LogInteractionScreen";

export default function App() {
  const dispatch = useDispatch();

  const { selectedHcpId } = useSelector(
    (state) => state.interactions
  );


  useEffect(() => {
    dispatch(loadHcps());
  }, [dispatch]);


  useEffect(() => {
    if (selectedHcpId) {
      dispatch(loadInteractions(selectedHcpId));
    }
  }, [selectedHcpId, dispatch]);


  return (
    <div className="app-shell">

      <div className="app-header">
        <h1>
          Log Interaction
        </h1>

        <p>
          AI-First CRM · HCP Module — log a visit via form or chat with your AI assistant.
        </p>
      </div>


      {/* Healthcare Professional dropdown removed here */}


      <LogInteractionScreen />

    </div>
  );
}