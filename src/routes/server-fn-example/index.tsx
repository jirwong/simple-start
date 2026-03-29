import { createFileRoute, useRouter } from '@tanstack/react-router';
import { createServerFn } from '@tanstack/react-start';

export const Route = createFileRoute('/server-fn-example/')({
  component: RouteComponent,
  loader: async () => {
    return await getDataFn();
  },
});

const dataStore = {
  message: 'default',
};

const getDataFn = createServerFn({ method: 'GET' }).handler(async () => {
  return { ...dataStore };
});

function setMessage(message: string) {
  dataStore.message = message;
}

const updateMessageFn = createServerFn({ method: 'POST' })
  .inputValidator((data: unknown) => {
    if (typeof data !== 'string') {
      throw new Error('Message must be a string');
    }

    return data;
  })
  .handler(async ({ data }) => {
    setMessage(data);
  });

function RouteComponent() {
  const router = useRouter();
  const data = Route.useLoaderData();

  async function updateMessage() {
    await updateMessageFn({ data: 'test' });
    await router.invalidate();
  }

  return (
    <div className="page-wrap">
      <h1 className="text-2xl my-4">Run server demo</h1>

      <button className="bg-red-500 p-2" onClick={updateMessage}>
        Update message
      </button>

      <br />
      <br />

      <p>{data.message}</p>
    </div>
  );
}
