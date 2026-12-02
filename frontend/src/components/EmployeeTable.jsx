import { Eye, Pencil, Trash2, Loader2, Users } from 'lucide-react';

function EmployeeTable({ employees, loading, onView, onEdit, onDelete }) {
  const formatDate = (dateString) => {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-white py-16 shadow-xs">
        <Loader2 className="h-8 w-8 animate-spin text-indigo-600" />
        <p className="mt-3 text-sm text-slate-500">Loading employees...</p>
      </div>
    );
  }

  if (employees.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-16 text-center shadow-xs">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-400">
          <Users className="h-6 w-6" />
        </div>
        <h3 className="mt-3 text-sm font-semibold text-slate-900">No employees found</h3>
        <p className="mt-1 text-sm text-slate-500">
          Try adjusting your search or filter, or add a new employee.
        </p>
      </div>
    );
  }

  const StatusBadge = ({ status }) => (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
        status === 'Active'
          ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600/20'
          : 'bg-rose-50 text-rose-700 ring-1 ring-rose-600/20'
      }`}
    >
      {status}
    </span>
  );

  return (
    <>
      {/* Mobile Card List (no horizontal scroll) */}
      <div className="space-y-3 md:hidden">
        {employees.map((emp) => (
          <div
            key={emp._id}
            className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <h3 className="truncate font-semibold text-slate-900">{emp.name}</h3>
                <p className="truncate text-xs text-slate-500">{emp.email}</p>
              </div>
              <StatusBadge status={emp.status} />
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2 border-t border-slate-100 pt-3 text-xs">
              <div>
                <span className="text-slate-400">Department: </span>
                <span className="font-medium text-slate-700">{emp.department}</span>
              </div>
              <div>
                <span className="text-slate-400">Phone: </span>
                <span className="font-medium text-slate-700">{emp.phone}</span>
              </div>
              <div className="col-span-2">
                <span className="text-slate-400">Designation: </span>
                <span className="font-medium text-slate-700">{emp.designation}</span>
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-2.5">
              <span className="text-xs text-slate-400">
                Joined {formatDate(emp.joiningDate)}
              </span>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => onView(emp)}
                  aria-label={`View ${emp.name}`}
                  className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-indigo-600 cursor-pointer"
                >
                  <Eye className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onEdit(emp)}
                  aria-label={`Edit ${emp.name}`}
                  className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-amber-600 cursor-pointer"
                >
                  <Pencil className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onDelete(emp)}
                  aria-label={`Delete ${emp.name}`}
                  className="rounded-lg p-1.5 text-slate-500 hover:bg-rose-50 hover:text-rose-600 cursor-pointer"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Desktop Table */}
      <div className="hidden overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs md:block">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
            <thead className="bg-slate-50 text-xs font-semibold tracking-wider text-slate-500 uppercase">
              <tr>
                <th className="px-6 py-3.5">Employee</th>
                <th className="px-6 py-3.5">Phone</th>
                <th className="px-6 py-3.5">Department</th>
                <th className="px-6 py-3.5">Designation</th>
                <th className="px-6 py-3.5">Joining Date</th>
                <th className="px-6 py-3.5">Status</th>
                <th className="px-6 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {employees.map((emp) => (
                <tr key={emp._id} className="transition hover:bg-slate-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="font-medium text-slate-900">{emp.name}</div>
                    <div className="text-xs text-slate-500">{emp.email}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-slate-600">
                    {emp.phone}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-slate-700">
                    {emp.department}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-slate-600">
                    {emp.designation}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-slate-600">
                    {formatDate(emp.joiningDate)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <StatusBadge status={emp.status} />
                  </td>
                  <td className="px-6 py-4 text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => onView(emp)}
                        title="View Details"
                        aria-label={`View ${emp.name}`}
                        className="rounded-lg p-1.5 text-slate-500 transition hover:bg-slate-100 hover:text-indigo-600 cursor-pointer"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onEdit(emp)}
                        title="Edit Employee"
                        aria-label={`Edit ${emp.name}`}
                        className="rounded-lg p-1.5 text-slate-500 transition hover:bg-slate-100 hover:text-amber-600 cursor-pointer"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDelete(emp)}
                        title="Delete Employee"
                        aria-label={`Delete ${emp.name}`}
                        className="rounded-lg p-1.5 text-slate-500 transition hover:bg-rose-50 hover:text-rose-600 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

export default EmployeeTable;