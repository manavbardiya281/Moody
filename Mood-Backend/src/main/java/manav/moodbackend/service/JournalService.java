package manav.moodbackend.service;

import lombok.RequiredArgsConstructor;
import manav.moodbackend.dto.JournalDTO;
import manav.moodbackend.entity.Journal;
import manav.moodbackend.repository.JournalRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class JournalService {

    private final JournalRepository journalRepository;

    @Transactional
    public JournalDTO createJournal(Long userId, JournalDTO dto) {
        Journal journal = Journal.builder()
                .userId(userId)
                .title(dto.getTitle())
                .content(dto.getContent())
                .mood(dto.getMood())
                .stressLevel(dto.getStressLevel())
                .sleepHours(dto.getSleepHours())
                .energyLevel(dto.getEnergyLevel())
                .tags(dto.getTags())
                .build();
        Journal saved = journalRepository.save(journal);
        return toDTO(saved);
    }

    public List<JournalDTO> getJournals(Long userId) {
        List<Journal> journals = journalRepository.findByUserIdOrderByCreatedAtDesc(userId);
        return journals.stream().map(this::toDTO).collect(Collectors.toList());
    }

    public JournalDTO getJournalById(Long id, Long userId) {
        Optional<Journal> opt = journalRepository.findById(id);
        if (opt.isPresent() && opt.get().getUserId().equals(userId)) {
            return toDTO(opt.get());
        }
        return null;
    }

    @Transactional
    public JournalDTO updateJournal(Long id, Long userId, JournalDTO dto) {
        Optional<Journal> opt = journalRepository.findById(id);
        if (opt.isPresent() && opt.get().getUserId().equals(userId)) {
            Journal j = opt.get();
            j.setTitle(dto.getTitle());
            j.setContent(dto.getContent());
            j.setMood(dto.getMood());
            j.setStressLevel(dto.getStressLevel());
            j.setSleepHours(dto.getSleepHours());
            j.setEnergyLevel(dto.getEnergyLevel());
            j.setTags(dto.getTags());
            Journal updated = journalRepository.save(j);
            return toDTO(updated);
        }
        return null;
    }

    @Transactional
    public boolean deleteJournal(Long id, Long userId) {
        Optional<Journal> opt = journalRepository.findById(id);
        if (opt.isPresent() && opt.get().getUserId().equals(userId)) {
            journalRepository.deleteById(id);
            return true;
        }
        return false;
    }

    public List<JournalDTO> searchJournals(Long userId, String query, String moodFilter) {
        List<Journal> journals = journalRepository.findByUserIdOrderByCreatedAtDesc(userId);
        return journals.stream()
                .filter(j -> {
                    boolean matchesQuery = (query == null || query.isBlank()) ||
                            (j.getTitle() != null && j.getTitle().toLowerCase().contains(query.toLowerCase())) ||
                            (j.getContent() != null && j.getContent().toLowerCase().contains(query.toLowerCase()));
                    boolean matchesMood = (moodFilter == null || moodFilter.isBlank() || moodFilter.equalsIgnoreCase("All")) ||
                            (j.getMood() != null && j.getMood().equalsIgnoreCase(moodFilter));
                    return matchesQuery && matchesMood;
                })
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    private JournalDTO toDTO(Journal journal) {
        return JournalDTO.builder()
                .id(journal.getId())
                .userId(journal.getUserId())
                .title(journal.getTitle())
                .content(journal.getContent())
                .mood(journal.getMood())
                .stressLevel(journal.getStressLevel())
                .sleepHours(journal.getSleepHours())
                .energyLevel(journal.getEnergyLevel())
                .tags(journal.getTags())
                .createdAt(journal.getCreatedAt())
                .updatedAt(journal.getUpdatedAt())
                .build();
    }
}
