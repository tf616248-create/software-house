interface User {
    id: number;
    name: string;
    email: string;
    role: UserRole;
    createdAt: string;

}
type UserRole = 'admin' | 'agent' | 'customer';
// export default type{ User,UserRole};
export type { User, UserRole };