import {
  HydrationBoundary,
  QueryClient,
  dehydrate,
} from "@tanstack/react-query";
import { fetchNotes } from "@/lib/api";
import NotesClient from "./Notes.client";
const PER_PAGE = 10;

export default async function App() {
  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: ["notes", 1, PER_PAGE],
    queryFn: () => fetchNotes({ page: 1, perPage: PER_PAGE }),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NotesClient />
    </HydrationBoundary>
  );
  //   const [page, setPage] = useState(1);
  //   const [modalIsOpen, setModalIsOpen] = useState(false);
  //   const [searchQuery, setSearchQuery] = useState("");
  //   const [debouncedSearch] = useDebounce(searchQuery, 500);
  //   const { data, isError, isLoading, error } = useQuery({
  //     queryKey: ["notes", page, PER_PAGE, debouncedSearch],
  //     queryFn: () =>
  //       fetchNotes({ page, perPage: PER_PAGE, search: debouncedSearch }),
  //     placeholderData: keepPreviousData,
  //   });
  //   const handleSearchChange = (value: string) => {
  //     setSearchQuery(value);
  //     setPage(1);
  //   };
  //   const handleModal = () => {
  //     setModalIsOpen(!modalIsOpen);
  //   };
  //   return (
  //     <div className={css.app}>
  //       <header className={css.toolbar}>
  //         <SearchBox value={searchQuery} onChange={handleSearchChange} />
  //         {data && data.totalPages > 1 && (
  //           <Pagination
  //             totalPages={data?.totalPages || 0}
  //             currentPage={page}
  //             onPageChange={setPage}
  //           />
  //         )}
  //         <button className={css.button} onClick={handleModal}>
  //           Create note +
  //         </button>
  //       </header>
  //       {data && data.notes.length > 0 && <NoteList notes={data.notes} />}
  //       {!isLoading && !isError && data && data.notes.length === 0 && (
  //         <p className={css.empty}>No notes found</p>
  //       )}
  //       {isLoading && <Loader />}
  //       {isError && <ErrorMessage message={error.message} />}
  //       {modalIsOpen && (
  //         <Modal onClose={handleModal}>
  //           <NoteForm onClose={handleModal} />
  //         </Modal>
  //       )}
  //     </div>
  //   );
}
