(function () {
  var form = document.getElementById('articleForm');
  var titleInput = document.getElementById('articleTitle');
  var descriptionInput = document.getElementById('articleDescription');
  var imageInput = document.getElementById('articleImage');
  var imageError = document.getElementById('articleImageError');
  var list = document.getElementById('articleList');
  var emptyRow = document.getElementById('emptyArticleList');

  if (!form || !titleInput || !descriptionInput || !imageInput || !imageError || !list || !emptyRow) {
    return;
  }

  var selectedImage = '';
  var imageRequest = 0;
  var imageReadPending = false;

  function bindPostInteractions(article) {
    var titleLink = article.querySelector('.article-title-link');

    if (!titleLink) {
      throw new Error('Article post elements could not be found.');
    }

    titleLink.addEventListener('click', function (event) {
      event.preventDefault();
    });
  }

  Array.prototype.forEach.call(list.querySelectorAll('.post'), bindPostInteractions);

  imageInput.addEventListener('change', function () {
    var file = imageInput.files && imageInput.files[0];
    var request = ++imageRequest;

    imageError.textContent = '';
    selectedImage = '';
    imageReadPending = false;

    if (!file) {
      return;
    }

    if (!file.type || file.type.indexOf('image/') !== 0) {
      imageInput.value = '';
      imageError.textContent = 'Please choose a valid image file.';
      return;
    }

    imageReadPending = true;
    var reader = new FileReader();
    reader.onload = function () {
      if (request !== imageRequest) {
        return;
      }

      imageReadPending = false;
      if (typeof reader.result !== 'string') {
        imageError.textContent = 'The selected image could not be read.';
        return;
      }

      selectedImage = reader.result;
    };
    reader.onerror = function () {
      if (request === imageRequest) {
        imageReadPending = false;
        imageError.textContent = 'The selected image could not be read.';
      }
    };
    reader.readAsDataURL(file);
  });

  form.addEventListener('submit', function (event) {
    event.preventDefault();

    if (!form.reportValidity()) {
      return;
    }

    if (imageReadPending) {
      imageError.textContent = 'Please wait for the image to finish loading.';
      return;
    }

    if (!selectedImage) {
      imageError.textContent = 'Please choose an image before adding the article.';
      return;
    }

    var article = document.createElement('div');
    var userBlock = document.createElement('div');
    var actions = document.createElement('div');
    var editButton = document.createElement('button');
    var editIcon = document.createElement('i');
    var trashButton = document.createElement('button');
    var trashIcon = document.createElement('i');
    var userContent = document.createElement('div');
    var thumbnail = document.createElement('img');
    var username = document.createElement('span');
    var title = document.createElement('a');
    var timestamp = document.createElement('span');
    var activity = document.createElement('div');
    var description = document.createElement('p');

    article.className = 'post';
    userBlock.className = 'user-block';
    actions.className = 'article-actions';
    actions.setAttribute('aria-label', 'Article actions');
    editButton.type = 'button';
    editButton.className = 'btn btn-sm btn-outline-primary article-edit';
    editButton.title = 'Edit article';
    editButton.setAttribute('aria-label', 'Edit article');
    editIcon.className = 'fa fa-edit';
    editButton.appendChild(editIcon);
    trashButton.type = 'button';
    trashButton.className = 'btn btn-sm btn-outline-danger article-trash';
    trashButton.title = 'Trash article';
    trashButton.setAttribute('aria-label', 'Trash article');
    trashIcon.className = 'fa fa-trash-o';
    trashButton.appendChild(trashIcon);
    actions.appendChild(editButton);
    actions.appendChild(trashButton);
    userContent.className = 'article-user-content';
    thumbnail.className = 'img-bordered-sm rounded-circle';
    thumbnail.src = selectedImage;
    thumbnail.alt = titleInput.value.trim();
    username.className = 'username';
    title.className = 'article-title-link';
    title.href = '#';
    title.textContent = titleInput.value.trim();
    username.appendChild(title);
    timestamp.className = 'description';
    timestamp.textContent = 'Just now';
    userContent.appendChild(thumbnail);
    userContent.appendChild(username);
    userContent.appendChild(timestamp);
    userBlock.appendChild(actions);
    userBlock.appendChild(userContent);

    activity.className = 'activitytimeline';
    description.textContent = descriptionInput.value.trim();

    activity.appendChild(description);
    article.appendChild(userBlock);
    article.appendChild(activity);
    bindPostInteractions(article);
    list.insertBefore(article, list.firstChild);
    emptyRow.hidden = true;

    form.reset();
    selectedImage = '';
    imageError.textContent = '';
    titleInput.focus();
  });
})();
