'use client';

import AdminAvailabilityForm from './AdminAvailabilityForm';

export default function AdminContainer() {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-2xl mx-auto px-4 py-8 sm:py-12">
        {/* Header */}
        <div className="mb-8 sm:mb-12">
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-2 text-balance">
            Manage Availability
          </h1>
          <p className="text-muted-foreground text-balance">
            Set your weekly schedule to define when clients can book appointments. Configure each day
            of the week with your available hours.
          </p>
        </div>

        {/* Admin form */}
        <AdminAvailabilityForm />
      </div>
    </div>
  );
}
