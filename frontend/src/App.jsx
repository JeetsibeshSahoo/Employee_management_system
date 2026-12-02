import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AlertCircle, X } from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';
import {
  fetchEmployees,
  addEmployee,
  editEmployee,
  removeEmployee,
  clearError,
} from './store/employeeSlice';
import Navbar from './components/Navbar';
import StatsCards from './components/StatsCards';
import SearchFilterBar from './components/SearchFilterBar';
import EmployeeTable from './components/EmployeeTable';
import EmployeeFormModal from './components/EmployeeFormModal';
import EmployeeDetailModal from './components/EmployeeDetailModal';
import ConfirmDeleteModal from './components/ConfirmDeleteModal';

function App() {
  const dispatch = useDispatch();
  const { items, loading, submitting, error, search, statusFilter } = useSelector(
    (state) => state.employees
  );

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [viewingEmployee, setViewingEmployee] = useState(null);
  const [deletingEmployee, setDeletingEmployee] = useState(null);

  // Fetch employees whenever search or statusFilter changes (debounced 300ms)
  useEffect(() => {
    const timer = setTimeout(() => {
      dispatch(fetchEmployees({ search, status: statusFilter }));
    }, 300);

    return () => clearTimeout(timer);
  }, [dispatch, search, statusFilter]);

  const handleOpenAdd = () => {
    dispatch(clearError());
    setEditingEmployee(null);
    setIsFormOpen(true);
  };

  const handleOpenEdit = (employee) => {
    dispatch(clearError());
    setEditingEmployee(employee);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    dispatch(clearError());
    setIsFormOpen(false);
    setEditingEmployee(null);
  };

  const handleFormSubmit = async (formData) => {
    if (editingEmployee) {
      const result = await dispatch(
        editEmployee({ id: editingEmployee._id, employeeData: formData })
      );
      if (editEmployee.fulfilled.match(result)) {
        toast.success('Employee updated successfully');
        handleCloseForm();
      } else {
        toast.error(result.payload || 'Failed to update employee');
      }
    } else {
      const result = await dispatch(addEmployee(formData));
      if (addEmployee.fulfilled.match(result)) {
        toast.success('Employee added successfully');
        handleCloseForm();
      } else {
        toast.error(result.payload || 'Failed to add employee');
      }
    }
  };

  const handleConfirmDelete = async () => {
    if (!deletingEmployee) return;

    const result = await dispatch(removeEmployee(deletingEmployee._id));
    if (removeEmployee.fulfilled.match(result)) {
      toast.success(`${deletingEmployee.name} deleted`);
      setDeletingEmployee(null);
    } else {
      toast.error(result.payload || 'Failed to delete employee');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Toaster position="top-right" />
      <Navbar onAddClick={handleOpenAdd} />

      <main className="mx-auto max-w-7xl space-y-5 px-4 py-5 sm:space-y-6 sm:px-6 sm:py-6 lg:px-8">
        {/* Global API Error Banner (shown when modal is closed) */}
        {error && !isFormOpen && (
          <div className="flex items-center justify-between rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
            <div className="flex items-center gap-2">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
            <button
              type="button"
              onClick={() => dispatch(clearError())}
              aria-label="Dismiss error"
              className="rounded p-1 hover:bg-rose-100 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

        <StatsCards employees={items} />
        <SearchFilterBar />
        <EmployeeTable
          employees={items}
          loading={loading}
          onView={(emp) => setViewingEmployee(emp)}
          onEdit={handleOpenEdit}
          onDelete={(emp) => setDeletingEmployee(emp)}
        />
      </main>

      <EmployeeFormModal
        isOpen={isFormOpen}
        onClose={handleCloseForm}
        onSubmit={handleFormSubmit}
        initialData={editingEmployee}
        submitting={submitting}
        apiError={isFormOpen ? error : null}
      />

      <EmployeeDetailModal
        employee={viewingEmployee}
        onClose={() => setViewingEmployee(null)}
        onEdit={handleOpenEdit}
      />

      <ConfirmDeleteModal
        employee={deletingEmployee}
        onClose={() => setDeletingEmployee(null)}
        onConfirm={handleConfirmDelete}
        deleting={submitting}
      />
    </div>
  );
}

export default App;