class SearchView {
  _parentElement = document.querySelector(".hero__search");

  _addHandlerImplement(handler, e) {
    e.preventDefault();
    const searchValue = this._parentElement.querySelector("input").value;
    handler(searchValue);
    this._parentElement.querySelector("input").value = "";
  }

  addHandlerSearch(handler) {
    this._parentElement.addEventListener(
      "submit",
      this._addHandlerImplement.bind(this, handler) // pass handler here
    );
  }
}

export default new SearchView();
