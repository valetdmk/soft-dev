import { StringDisplay } from './level1/StringDisplay';
import { Calculator } from './level1/Calculator';
import { BooleanDisplay } from './level1/BooleanDisplay';
import { UserList } from './level2/UserList';
import { StudentCard } from './level2/StudentCard';
import { FunctionDemo } from './level3/FunctionDemo';
import { EventHandlers } from './level3/EventHandlers';
import { UserForm } from './level3/UserForm';
import { UsingUtils } from './level4/UsingUtils';
import { UserServiceDemo } from './level4/UserServiceDemo';

function App() {
  return (
    <div>
      <StringDisplay />
      <Calculator />
      <BooleanDisplay />
      <UserList />
      <StudentCard />
      <FunctionDemo />
      <EventHandlers />
      <UserForm />
      <UsingUtils />
      <UserServiceDemo />
    </div>
  );
}

export default App;