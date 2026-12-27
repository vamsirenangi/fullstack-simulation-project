import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ErrorMessage } from './Status';

const blank = { full_name: '', email: '', job_title: '', department_id: '', hire_date: '' };

export default function EmployeeForm({ initial, departments, onSave, saving, error }) {
  const [form, setForm] = useState({ ...blank, ...initial });
  const change = (event) => {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  };
  function submit(event) {
    event.preventDefault();
    onSave({
      full_name: form.full_name.trim(), email: form.email.trim(),
      job_title: form.job_title.trim(), department_id: Number(form.department_id),
      hire_date: form.hire_date,
    });
  }
  return (
    <form className="panel form" onSubmit={submit}>
      <ErrorMessage message={error} />
      <div className="form-grid">
        <label>Full name<input name="full_name" value={form.full_name} onChange={change} required minLength={2} maxLength={120} /></label>
        <label>Work email<input name="email" type="email" value={form.email} onChange={change} required maxLength={254}/></label>
        <label>Job title<input name="job_title" value={form.job_title} onChange={change} required minLength={2} maxLength={100}/></label>
        <label>Department<select name="department_id" value={form.department_id} onChange={change} required><option value="">Select department</option>{departments.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}</select></label>
        <label>Hire date<input name="hire_date" type="date" value={form.hire_date} onChange={change} required /></label>
      </div>
      <div className="form-actions"><Link className="button secondary" to="/employees">Cancel</Link><button disabled={saving}>{saving ? 'Saving…' : 'Save employee'}</button></div>
    </form>
  );
}
