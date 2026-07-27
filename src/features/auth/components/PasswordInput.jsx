// PasswordInput — presentational password field.

function PasswordInput({ id = "password", placeholder = "••••••••", value, onChange }) {
  console.log("Value: ", value);
  return (
    <input
      id={id}
      name={id}
      type="password"
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
    />
  );
}

export default PasswordInput;
