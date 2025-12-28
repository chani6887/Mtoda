import { useState, useMemo ,useEffect} from 'react';

/**
 * Custom hook for managing state machine configuration
 * @returns {Object} State and functions for managing statuses, transitions, and initial status
 */
export const useStateMachine = () => {
  const [statuses, setStatuses] = useState([]);
  const [transitions, setTransitions] = useState([]);
  const [initialStatus, setInitialStatusState] = useState(null);


  // --- 1. אפקט טעינה ראשונית מהשרת ---
  useEffect(() => {
    const loadFromBrowser = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/machine');
        if (response.ok) {
          const data = await response.json();
          // מעדכנים את ה-State המקומי עם מה ששמור בשרת
          if (data.statuses) setStatuses(data.statuses);
          if (data.transitions) setTransitions(data.transitions);
          if (data.initial !== undefined) setInitialStatusState(data.initial);
          console.log("Successfully loaded from server");
        }
      } catch (error) {
        console.error("Failed to fetch from server, using empty state", error);
      }
    };
    loadFromBrowser();
  }, []); // רץ רק פעם אחת בטעינת האפליקציה

  // --- 2. אפקט שמירה אוטומטית (Debounce) ---
  useEffect(() => {
    // מונעים שמירה של מצב ריק אם בדיוק פתחנו את האפליקציה והשרת עוד לא ענה
    if (statuses.length === 0 && !initialStatus) return;

    const timer = setTimeout(async () => {
      try {
        const config = {
          initial: initialStatus,
          statuses: statuses,
          transitions: transitions
        };

        await fetch('http://localhost:5000/api/machine/save', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(config),
        });
        console.log("Auto-save sync complete");
      } catch (error) {
        console.error("Auto-save failed ", error);
      }
    }, 800); // מחכה 800 מילי-שניות של שקט לפני השמירה

    return () => clearTimeout(timer); // ניקוי הטיימר אם בוצע שינוי נוסף מהר
  }, [statuses, transitions, initialStatus]);


  /**
   * Calculate reachable statuses from initialStatus using BFS
   */
  const reachableStatuses = useMemo(() => {
    if (!initialStatus) return new Set();

    const reachable = new Set([initialStatus]);
    const queue = [initialStatus];
    
    while (queue.length > 0) {
      const current = queue.shift();
      
      // Find all transitions from current status
      transitions.forEach((transition) => {
        if (transition.from === current && !reachable.has(transition.to)) {
          reachable.add(transition.to);
          queue.push(transition.to);
        }
      });
    }
    
    return reachable;
  }, [initialStatus, transitions]);

  /**
   * Calculate final statuses (statuses with no outgoing transitions)
   */
  const finalStatuses = useMemo(() => {
    const statusesWithOutgoing = new Set(
      transitions.map((transition) => transition.from)
    );
    
    return new Set(
      statuses.filter((status) => !statusesWithOutgoing.has(status))
    );
  }, [statuses, transitions]);

  /**
   * Adds a new status if it doesn't already exist
   * @param {string} name - The name of the status to add
   */
  const addStatus = (name) => {
    if (!name || typeof name !== 'string') return;
    
    const trimmedName = name.trim();
    if (!trimmedName) return;
    
    setStatuses((prevStatuses) => {
      if (prevStatuses.includes(trimmedName)) {
        return prevStatuses;
      }
      return [...prevStatuses, trimmedName];
    });
  };

  /**
   * Deletes a status and removes all associated transitions
   * @param {string} name - The name of the status to delete
   */
  const deleteStatus = (name) => {
    setStatuses((prevStatuses) => 
      prevStatuses.filter((status) => status !== name)
    );
    
    setTransitions((prevTransitions) => 
      prevTransitions.filter(
        (transition) => transition.from !== name && transition.to !== name
      )
    );
    
    setInitialStatusState((prevInitial) => 
      prevInitial === name ? null : prevInitial
    );
  };

  /**
   * Adds a new transition
   * @param {string} name - The name/label of the transition
   * @param {string} from - The source status
   * @param {string} to - The destination status
   */
  const addTransition = (name, from, to) => {
    if (!name || !from || !to) return;
    
    const newTransition = {
      id: Date.now() + Math.random(), // Simple unique ID generation
      name: name.trim(),
      from,
      to
    };
    
    setTransitions((prevTransitions) => [...prevTransitions, newTransition]);
  };

  /**
   * Deletes a transition by its ID
   * @param {number|string} id - The ID of the transition to delete
   */
  const deleteTransition = (id) => {
    setTransitions((prevTransitions) => 
      prevTransitions.filter((transition) => transition.id !== id)
    );
  };

  /**
   * Sets the initial status
   * @param {string} name - The name of the status to set as initial
   */
  const setInitialStatus = (name) => {
    if (!name || !statuses.includes(name)) {
      setInitialStatusState(null);
      return;
    }
    setInitialStatusState(name);
  };

  /**
   * Resets all configuration to empty state
   */
  const resetConfig = () => {
    setStatuses([]);
    setTransitions([]);
    setInitialStatusState(null);
  };

  /**
   * Get labels for a specific status
   * @param {string} statusName - The name of the status
   * @returns {Object} { isInitial, isOrphan, isFinal }
   */
  const getStatusLabels = (statusName) => {
    const isInitial = statusName === initialStatus;
    const isOrphan = initialStatus ? !reachableStatuses.has(statusName) : false;
    const isFinal = finalStatuses.has(statusName);
    
    return {
      isInitial,
      isOrphan,
      isFinal
    };
  };

  return {
    // State
    statuses,
    transitions,
    initialStatus,
    
    // Functions
    addStatus,
    deleteStatus,
    addTransition,
    deleteTransition,
    setInitialStatus,
    resetConfig,
    getStatusLabels
  };
};
