import { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { getEmployee, getDepartments, saveEmployee } from '../api/employees';
import { errorMessage } from '../api/client';
import EmployeeForm from '../components/EmployeeForm';
import { Loading, ErrorMessage, StatusBadge } from '../components/Status';

export default function EmployeeEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [loadError, setLoadError] = useState('');
  const [saveError, setSaveError] = useState('');
  const [saving, setSaving] = useState(false);
  useEffect(() => {
    let current = true;
    setData(null);
    setLoadError('');
    Promise.all([getDepartments(), id ? getEmployee(id) : Promise.resolve(null)])
      .then(([departments, employee]) => { if (current) setData({ departments, employee }); })
      .catch(err => { if (current) setLoadError(errorMessage(err)); });
    return () => { current = false; };
  }, [id]);
  async function onSave(payload) {
    setSaving(true);
    setSaveError('');
    try {
      await saveEmployee(payload, id);
      navigate('/employees');
    } catch (err) {
      setSaveError(errorMessage(err));
    } finally {
      setSaving(false);
    }
  }
  return (
    <>
      <Link className="text-link" to="/employees">← Employees</Link>
      <div className="page-heading"><div><h1>{id ? 'Edit employee' : 'Add employee'}</h1><p>{id ? 'Update employee details.' : 'Create an employee record.'}</p></div>{data?.employee && <StatusBadge status={data.employee.status} />}</div>
      {loadError ? <ErrorMessage message={loadError} /> : !data ? <Loading /> : <EmployeeForm initial={data.employee} departments={data.departments} onSave={onSave} saving={saving} error={saveError} />}
    </>
  );
}
