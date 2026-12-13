import { money, formatDate } from '../utils/format';

export default function TransactionRows({ rows, onEdit, onDelete }) {
  if (!rows?.length) return <div className="empty-state">No transactions yet. Add your first income or expense to get started.</div>;
  return <div className="table-scroll"><table><thead><tr><th>TRANSACTION</th><th>CATEGORY</th><th>DATE</th><th>AMOUNT</th>{onEdit && <th>ACTIONS</th>}</tr></thead><tbody>
    {rows.map(r => <tr key={r._id}>
      <td><div className="transaction-name"><span className={`transaction-symbol ${r.type}`}>{r.type === 'income' ? '↙' : '↗'}</span><span><strong>{r.title}</strong><small>{r.description || r.type}</small></span></div></td>
      <td><span className="category-pill">{r.category}</span></td>
      <td>{formatDate(r.date)}</td>
      <td className={`amount ${r.type}`}>{r.type === 'income' ? '+' : '-'}{money(r.amount)}</td>
      {onEdit && <td><div className="row-actions"><button onClick={() => onEdit(r)}>Edit</button><button className="delete-action" onClick={() => onDelete(r._id)}>Delete</button></div></td>}
    </tr>)}
  </tbody></table></div>;
}
