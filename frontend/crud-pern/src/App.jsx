import EmployeeTable from "./components/EmployeeTable";
import { useQuery } from "@tanstack/react-query";

const App = () => {
  const baseURL = import.meta.env.VITE_BASE_URL;

  async function fetchEmployeeDetails() {
    const res = await fetch(baseURL);
    const data = await res.json();
    if (!res.ok) {
      throw new Error("Failed to fetch employeeDetails!");
    }
    return data;
  }

  const { isPending, isError, data, error } = useQuery({
    queryKey: ["employee_details"],
    queryFn: fetchEmployeeDetails,
  });

  if (isPending) return "loading...";
  if (isError) return error.message;

  return (
    <div className="flex justify-center items-center">
      <EmployeeTable data={data} />
    </div>
  );
};

export default App;
