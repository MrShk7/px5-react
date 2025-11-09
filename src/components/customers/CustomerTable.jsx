import PropTypes from 'prop-types'
import { format } from 'date-fns'

const headers = [
  { key: 'name', label: 'Customer Name' },
  { key: 'email', label: 'Email ID' },
  { key: 'phone', label: 'Phone No' },
  { key: 'totalBookings', label: 'No. of Service Booked' },
]

const formatDate = (value) => {
  if (!value) return '—'
  try {
    return format(new Date(value), 'dd/MM/yyyy')
  } catch (error) {
    return '—'
  }
}

const CustomerTable = ({ customers }) => {
  return (
    <div className="space-y-4">
      <div className="overflow-x-auto rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-900/5 md:block">
        <table className="hidden min-w-full divide-y divide-slate-200 md:table">
          <thead className="bg-slate-50">
            <tr>
              <th className="w-12 px-6 py-4">
                <input
                  type="checkbox"
                  className="h-4 w-4 rounded border-slate-300 text-indigo-500 focus:ring-indigo-200"
                  disabled
                />
              </th>
              {headers.map((header) => (
                <th
                  key={header.key}
                  className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-500"
                >
                  {header.label}
                </th>
              ))}
              <th className="w-20 px-6 py-4 text-right text-xs font-semibold uppercase tracking-wide text-slate-500">
                Action
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm text-slate-600">
            {customers.map((customer) => (
              <tr key={customer.id} className="hover:bg-indigo-50/30">
                <td className="px-6 py-4">
                  <input
                    type="checkbox"
                    className="h-4 w-4 rounded border-slate-300 text-indigo-500 focus:ring-indigo-200"
                  />
                </td>
                <td className="px-6 py-4 font-semibold text-slate-800">
                  {customer.name}
                </td>
                <td className="px-6 py-4 text-indigo-500">{customer.email}</td>
                <td className="px-6 py-4">{customer.phone || '—'}</td>
                <td className="px-6 py-4">{customer.totalBookings ?? 0}</td>
                <td className="px-6 py-4 text-right">
                  <div className="inline-flex items-center gap-3 text-xs text-slate-400">
                    <span>{customer.notes ? formatDate(customer.lastBookingAt) : ''}</span>
                    <button
                      type="button"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-xl text-slate-500 transition hover:border-indigo-200 hover:text-indigo-500"
                    >
                      ⋯
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {!customers.length && (
              <tr>
                <td
                  className="px-6 py-12 text-center text-sm font-medium text-slate-400"
                  colSpan={headers.length + 2}
                >
                  No customers yet. Once you start booking services, they’ll appear here.
                </td>
              </tr>
            )}
          </tbody>
        </table>

        <div className="flex items-center justify-between border-t border-slate-200 bg-slate-50 px-6 py-4 text-xs text-slate-500">
          <span>Show rows: 15</span>
          <div className="flex items-center gap-2">
            <button className="h-8 w-8 rounded-full border border-slate-200 text-lg" type="button">
              ‹
            </button>
            <span>1 of 1</span>
            <button className="h-8 w-8 rounded-full border border-slate-200 text-lg" type="button">
              ›
            </button>
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:hidden">
        {customers.map((customer) => (
          <div
            key={customer.id}
            className="space-y-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-xl shadow-slate-900/5"
          >
            <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="text-lg font-semibold text-slate-900">{customer.name}</p>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                  Customer
                </p>
              </div>
              <span className="self-start rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-600 sm:self-auto">
                {customer.totalBookings ?? 0} bookings
              </span>
            </div>

            <div className="grid gap-3 text-sm text-slate-500">
              <div className="flex justify-between gap-4">
                <span className="font-semibold text-slate-400">Email</span>
                <a href={`mailto:${customer.email}`} className="truncate font-semibold text-indigo-600">
                  {customer.email}
                </a>
              </div>
              <div className="flex justify-between gap-4">
                <span className="font-semibold text-slate-400">Phone</span>
                <span>{customer.phone || '—'}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="font-semibold text-slate-400">Last booking</span>
                <span>{formatDate(customer.lastBookingAt)}</span>
              </div>
            </div>
          </div>
        ))}

        {!customers.length && (
          <div className="rounded-3xl border border-dashed border-slate-200 bg-white/80 px-6 py-12 text-center text-sm font-medium text-slate-400">
            No customers yet. Once you start booking services, they’ll appear here.
          </div>
        )}
      </div>
    </div>
  )
}

CustomerTable.propTypes = {
  customers: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      name: PropTypes.string.isRequired,
      email: PropTypes.string.isRequired,
      phone: PropTypes.string,
      totalBookings: PropTypes.number,
      lastBookingAt: PropTypes.string,
      notes: PropTypes.string,
    }),
  ).isRequired,
}

export default CustomerTable

