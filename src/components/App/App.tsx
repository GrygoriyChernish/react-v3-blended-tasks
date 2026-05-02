import { useState } from 'react';
import { Toaster } from 'react-hot-toast';
import { getPhotos } from '../../services/photos';
import type { Photo } from '../../types/photo';
import Container from '../Container/Container';
import Form from '../Form/Form';
import Loader from '../Loader/Loader';
import Modal from '../Modal/Modal';
import PhotosGallery from '../PhotosGallery/PhotosGallery';
import Section from '../Section/Section';
import Text from '../Text/Text';

export default function App() {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const [selectedFoto, setSelectedFoto] = useState<Photo | null>(null);

  const handleSearch = async (query: string) => {
    try {
      setIsLoading(true);
      setIsError(false);
      const fetchedPhotos = await getPhotos(query);

      setPhotos(fetchedPhotos);
    } catch {
      setIsError(false);
      setPhotos([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelect = (photo: Photo) => {
    setSelectedFoto(photo);
  };

  const closeModal = () => setSelectedFoto(null);

  return (
    <>
      <Section>
        <Container>
          <Form onSubmit={handleSearch} />
          {isLoading && <Loader />}
          {isError && <Text textAlign="center">❌ Something went wrong</Text>}
          {photos.length > 0 && (
            <PhotosGallery photos={photos} onSelect={handleSelect} />
          )}
          {selectedFoto && (
            <Modal onClose={closeModal}>
              <img src={selectedFoto.src.large} alt={selectedFoto.alt} />
            </Modal>
          )}
          <Toaster position="top-right" />
        </Container>
      </Section>
    </>
  );
}
