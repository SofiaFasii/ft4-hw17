const URL = 'https://pixabay.com/api/'
const API_KEY = '57280664-73e0c70a0e8748ccf6861f56f'

export const fetchPixabay = (pages) => {
    return fetch(`${URL}?page=${pages}&key=${API_KEY}&image_type=photo&orientation=horizontal&per_page=12&editors_choice=true`)
        .then(resp => {
            if(!resp.ok){
                throw new Error(resp.status)
            }
            return resp.json()
        })
        .then(data => {return data.hits})
        .catch(err => console.log(err))
}