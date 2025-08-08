import { debounce } from '../utils/utils';

export class UserTable {
  users: any[] = [];
  perPage = 10;
  currentPage = 1;
  totalPages = 0;

  constructor() {
    // Wrap fetchUsers with debounce so it won't call API too often
    this.fetchUsers = debounce(this.fetchUsers.bind(this), 300);

    // Load first page initially
    this.fetchUsers();
  }

  // Fetch data from Random User API
  fetchUsers() {
    const url = `https://randomuser.me/api/?page=${this.currentPage}&results=${this.perPage}`;

    fetch(url)
      .then(res => res.json())
      .then(data => {
        this.users = data.results.map((u: any) => ({
          name: `${u.name.first} ${u.name.last}`,
          email: u.email
        }));
        this.totalPages = 10; // API doesn't give total, so set a fixed max
      })
      .catch(err => console.error('Error fetching users:', err));
  }

  changePerPage() {
    this.currentPage = 1; // reset to first page
    this.fetchUsers();
  }

  changePage(page: number) {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
      this.fetchUsers();
    }
  }
}
