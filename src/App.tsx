import { useCallback, useEffect } from 'react';
import { useSearchParams } from 'react-router';
import { assignments, assignmentsMap, defaultAssignment } from './assignments';

function App() {
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedAssignmentId = searchParams.get('example') || defaultAssignment;
  const selectedAssignment = assignmentsMap.get(selectedAssignmentId);
  const SelectedComponent = selectedAssignment?.component;
  const isProjectHomepage = !searchParams.has('example');
  const hideSidebar = searchParams.has('hideSidebar') || isProjectHomepage;

  const handleSelectAssignment = useCallback(
    (assignmentId: string) => {
      setSearchParams({ example: assignmentId });
    },
    [setSearchParams],
  );

  const toggleSidebar = useCallback(() => {
    const newParams = new URLSearchParams(searchParams);
    if (!newParams.has('example')) {
      // The clean homepage opens the final project without course navigation.
      // Adding its explicit example ID reveals the complete weekly archive.
      newParams.set('example', defaultAssignment);
    } else if (newParams.has('hideSidebar')) {
      newParams.delete('hideSidebar');
    } else {
      newParams.set('hideSidebar', 'true');
    }
    setSearchParams(newParams);
  }, [searchParams, setSearchParams]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        toggleSidebar();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [toggleSidebar]);

  return (
    <div className="w-screen h-screen flex bg-white">
      {isProjectHomepage && (
        <button
          type="button"
          onClick={toggleSidebar}
          className="fixed top-3 right-3 z-50 rounded-md border border-gray-300 bg-white/90 px-3 py-2 text-xs text-gray-600 shadow-sm backdrop-blur hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
        >
          View project archive
        </button>
      )}
      {/* Left Sidebar - Navigation */}
      {!hideSidebar && (
        <div className="w-[250px] border-r border-gray-300 p-4 overflow-y-auto">
          <h2 className="text-lg font-semibold mb-1">Project archive</h2>
          <p className="text-xs text-gray-500 mb-4">Weekly iterations</p>
          <nav className="space-y-2">
            {assignments.map((assignment) => (
              <button
                key={assignment.id}
                onClick={() => handleSelectAssignment(assignment.id)}
                className={`w-full text-left px-3 py-2 rounded transition-colors ${
                  selectedAssignmentId === assignment.id
                    ? 'font-bold bg-gray-100'
                    : 'hover:bg-gray-50'
                }`}
              >
                {assignment.name}
              </button>
            ))}
          </nav>
        </div>
      )}

      {/* Right Content - Visualization */}
      <div className="flex-1 flex items-center justify-center overflow-auto">
        {SelectedComponent ? <SelectedComponent /> : <div>Example not found</div>}
      </div>
    </div>
  );
}

export default App;
