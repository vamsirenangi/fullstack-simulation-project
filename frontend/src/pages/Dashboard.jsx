import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getDashboard } from '../api/employees';
import { errorMessage } from '../api/client';
import { Loading, ErrorMessage } from '../components/Status';

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  useEffect(() => {
    let current = true;
    getDashboard().then(result => { if (current) setData(result); })
      .catch(err => { if (current) setError(errorMessage(err)); });
    return () => { current = false; };
  }, []);
  return <>
    <div className="page-heading"><div><h1>Overview</h1><p>Your organization's employee directory at a glance.</p></div><Link to="/employees" className="button">View employees</Link></div>
    {error ? <ErrorMessage message={error} /> : !data ? <Loading /> : <>
      <div className="stats">
        {[['Total employees', data.total_employees], ['Active employees', data.active_employees], ['Departments', data.total_departments]].map(([label, value]) => <section className="panel stat" key={label}><span>{label}</span><strong>{value}</strong></section>)}
      </div>
      <section className="panel breakdown"><h2>Employees by department</h2>{data.by_department.map(item => <div className="bar-row" key={item.department}><span>{item.department}</span><div className="bar-track"><div style={{ width: (data.total_employees ? item.count / data.total_employees * 100 : 0) + '%' }} /></div><strong>{item.count}</strong></div>)}</section>
    </>}
  </>;
}
