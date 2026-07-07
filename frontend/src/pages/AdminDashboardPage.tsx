import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'react-hot-toast';
import { Card, SectionHeading, Badge, ActionButton, Skeleton } from '../components/ui';
import { adminService } from '../services/adminService';

export const AdminDashboardPage = () => {
  const queryClient = useQueryClient();
  const usersQuery = useQuery({ queryKey: ['admin-users'], queryFn: adminService.users });
  const analyticsQuery = useQuery({ queryKey: ['admin-analytics'], queryFn: adminService.analytics });

  const deleteMutation = useMutation({
    mutationFn: adminService.deleteUser,
    onSuccess: async () => {
      toast.success('User deleted');
      await queryClient.invalidateQueries({ queryKey: ['admin-users'] });
      await queryClient.invalidateQueries({ queryKey: ['admin-analytics'] });
    }
  });

  if (usersQuery.isLoading || analyticsQuery.isLoading) {
    return <Skeleton />;
  }

  const analytics = analyticsQuery.data;
  const users = usersQuery.data || [];

  return (
    <div className="space-y-8">
      <SectionHeading title="Admin Dashboard" subtitle="Manage users and monitor platform usage." />

      <div className="grid gap-4 md:grid-cols-4">
        {[
          { label: 'Users', value: analytics?.totalUsers || 0 },
          { label: 'Resumes', value: analytics?.totalResumes || 0 },
          { label: 'Interviews', value: analytics?.totalInterviews || 0 },
          { label: 'Roadmaps', value: analytics?.totalRoadmaps || 0 }
        ].map((item) => (
          <Card key={item.label}>
            <p className="text-sm text-slate-400">{item.label}</p>
            <p className="mt-3 text-3xl font-black text-white">{item.value}</p>
          </Card>
        ))}
      </div>

      <Card>
        <h3 className="text-xl font-semibold text-white">Users</h3>
        <div className="mt-4 overflow-hidden rounded-3xl border border-white/10">
          <table className="min-w-full divide-y divide-white/10 text-left text-sm">
            <thead className="bg-white/5 text-slate-300">
              <tr>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Role</th>
                <th className="px-4 py-3">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10 text-slate-200">
              {users.map((user: { _id: string; name: string; email: string; role: string }) => (
                <tr key={user._id} className="bg-slate-950/30">
                  <td className="px-4 py-3">{user.name}</td>
                  <td className="px-4 py-3">{user.email}</td>
                  <td className="px-4 py-3"><Badge>{user.role}</Badge></td>
                  <td className="px-4 py-3">
                    <ActionButton secondary onClick={() => deleteMutation.mutate(user._id)}>Delete</ActionButton>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};
